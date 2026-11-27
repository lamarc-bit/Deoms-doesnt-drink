import { useCallback, useEffect, useRef, useState } from 'react';
import { CLUES } from '../data/clues';
import { DRINK_MAP } from '../data/drinks';
import { evaluateDeomsInteraction } from '../engine/deomsLogic';
import { soundFx } from '../engine/soundFx';
import {
  DeomsMood,
  DrinkHistoryEntry,
  GameScreen,
  ReactionStage,
} from '../types/game';

export function useGameState() {
  const [screen, setScreen] = useState<GameScreen>('start');
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const [heldDrinkId, setHeldDrinkId] = useState<string | null>(null);
  const [offeredDrinkId, setOfferedDrinkId] = useState<string | null>(null);
  const [discoveredClueIds, setDiscoveredClueIds] = useState<string[]>([]);
  const [drinkHistory, setDrinkHistory] = useState<DrinkHistoryEntry[]>([]);
  const [drinksAttempted, setDrinksAttempted] = useState(0);
  const [emptyTalkCount, setEmptyTalkCount] = useState(0);
  const [lastDeomsLine, setLastDeomsLine] = useState<string | null>(null);

  const [reactionStage, setReactionStage] = useState<ReactionStage>('idle');
  const [deomsMood, setDeomsMood] = useState<DeomsMood>('unimpressed');
  const [captionText, setCaptionText] = useState<string>("I don't like to drink.");
  const [outburstText, setOutburstText] = useState<string | null>(null);
  const [veryBadFlash, setVeryBadFlash] = useState(false);
  const [muted, setMuted] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  /**
   * Completely resets all game progress, selected drink, clues,
   * drink history, reaction animations, attempts, and completion state.
   */
  const resetGame = useCallback(
    (targetScreen: GameScreen = 'playing') => {
      clearScheduledTimers();
      setHeldDrinkId(null);
      setOfferedDrinkId(null);
      setDiscoveredClueIds([]);
      setDrinkHistory([]);
      setDrinksAttempted(0);
      setEmptyTalkCount(0);
      setLastDeomsLine(null);
      setReactionStage('idle');
      setDeomsMood('unimpressed');
      setCaptionText("I don't like to drink.");
      setOutburstText(null);
      setVeryBadFlash(false);
      setShowNotes(false);
      setShowHistory(false);
      setShowHowToPlay(false);
      setScreen(targetScreen);
    },
    [clearScheduledTimers]
  );

  const startGame = useCallback(() => {
    resetGame('playing');
  }, [resetGame]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundFx.muted = next;
      return next;
    });
  }, []);

  const openNotes = useCallback(() => {
    setShowNotes(true);
    setDiscoveredClueIds(CLUES.map((c) => c.id));
  }, []);

  const selectDrink = useCallback(
    (drinkId: string) => {
      if (reactionStage.startsWith('win-')) return;
      const drink = DRINK_MAP[drinkId];
      if (!drink) return;
      clearScheduledTimers();
      setReactionStage('idle');
      setOutburstText(null);
      setVeryBadFlash(false);
      setOfferedDrinkId(null);
      setHeldDrinkId(drinkId);
      setDeomsMood('unimpressed');
      soundFx.playPickupDrink();
    },
    [clearScheduledTimers, reactionStage]
  );

  const offerOrTalkToDeoms = useCallback(() => {
    if (reactionStage === 'win-celebrate') {
      setScreen('won');
      return;
    }

    if (
      reactionStage === 'normal-pause' ||
      reactionStage === 'bad-beat1' ||
      reactionStage === 'partial-zoom' ||
      reactionStage === 'almost-zoom' ||
      reactionStage.startsWith('win-')
    ) {
      return;
    }

    clearScheduledTimers();
    setVeryBadFlash(false);

    const result = evaluateDeomsInteraction(
      heldDrinkId,
      lastDeomsLine,
      emptyTalkCount
    );
    setLastDeomsLine(result.lineUsed);

    // 1. Normal refusal (empty-handed)
    if (result.reactionTier === 'normal') {
      setEmptyTalkCount((prev) => prev + 1);
      setOfferedDrinkId(null);
      setDeomsMood('unimpressed');
      setReactionStage('normal-pause');
      setCaptionText('...');
      setOutburstText(null);

      scheduleTimer(() => {
        soundFx.playRefusal();
        setReactionStage('normal-spoken');
        setCaptionText(result.lineUsed);
      }, 420);
      return;
    }

    const offeredDrink = heldDrinkId ? DRINK_MAP[heldDrinkId] : undefined;
    setOfferedDrinkId(heldDrinkId);
    const nextAttemptNumber = drinksAttempted + 1;
    setDrinksAttempted(nextAttemptNumber);

    if (offeredDrink) {
      setDrinkHistory((prev) => [
        {
          attemptNumber: nextAttemptNumber,
          drinkId: offeredDrink.id,
          drinkName: offeredDrink.name,
          properties: offeredDrink.properties,
          reactionText: result.lineUsed,
          outcome:
            result.reactionTier === 'win'
              ? 'accepted'
              : result.reactionTier === 'partial' || result.reactionTier === 'almost'
                ? 'partial'
                : 'wrong',
        },
        ...prev,
      ]);
    }

    // 2. Very Bad drink
    if (result.reactionTier === 'very-bad') {
      soundFx.playRefusal();
      setDeomsMood('disgusted');
      setReactionStage('very-bad');
      setVeryBadFlash(true);
      setCaptionText(result.lineUsed);
      setOutburstText(result.outburst ?? 'NO.');

      scheduleTimer(() => {
        setVeryBadFlash(false);
        setReactionStage('normal-spoken');
      }, 420);
      return;
    }

    // 3. Bad drink
    if (result.reactionTier === 'bad') {
      soundFx.playRefusal();
      setDeomsMood('disgusted');
      setReactionStage('bad-beat1');
      setCaptionText(result.beat1Text ?? 'What is that?');
      setOutburstText(null);

      scheduleTimer(() => {
        soundFx.playRefusal();
        setReactionStage('bad-beat2');
        setCaptionText(result.lineUsed);
        setOutburstText(result.outburst ?? 'ABSOLUTELY NOT.');
      }, 850);
      return;
    }

    // 4. Partial match
    if (result.reactionTier === 'partial') {
      setDeomsMood('suspicious');
      setReactionStage('partial-zoom');
      setCaptionText('…wait.');
      setOutburstText('“…wait.”');

      scheduleTimer(() => {
        soundFx.playPickupDrink();
        setReactionStage('partial-spoken');
        setOutburstText(null);
        setCaptionText(result.lineUsed);
      }, 1050);
      return;
    }

    // 5. Almost correct
    if (result.reactionTier === 'almost') {
      setDeomsMood('interested');
      setReactionStage('almost-zoom');
      setCaptionText('…wait.');
      setOutburstText('“…wait.”');

      scheduleTimer(() => {
        setOutburstText(null);
        setCaptionText(result.beat1Text ?? 'Where did you get that?');
      }, 800);

      scheduleTimer(() => {
        soundFx.playPickupDrink();
        setReactionStage('almost-spoken');
        setCaptionText(result.lineUsed);
      }, 1750);
      return;
    }

    // 6. Correct drink choreography
    if (result.reactionTier === 'win') {
      setDeomsMood('impressed');
      setReactionStage('win-approach');
      setCaptionText('...');
      setOutburstText(null);

      scheduleTimer(() => {
        setReactionStage('win-hold');
      }, 420);

      scheduleTimer(() => {
        soundFx.playWin();
        setReactionStage('win-fine');
        setOutburstText('“…fine.”');
        setCaptionText('…fine.');
      }, 1450);

      scheduleTimer(() => {
        setReactionStage('win-onesip');
        setOutburstText('“One sip.”');
        setCaptionText('One sip.');
      }, 2400);

      scheduleTimer(() => {
        setReactionStage('win-celebrate');
        setOutburstText('“I still don’t like drinking.”');
        setCaptionText("I still don't like drinking.");
      }, 3450);

      scheduleTimer(() => {
        setScreen('won');
      }, 4900);
    }
  }, [
    clearScheduledTimers,
    drinksAttempted,
    emptyTalkCount,
    heldDrinkId,
    lastDeomsLine,
    reactionStage,
    scheduleTimer,
  ]);

  return {
    screen,
    showHowToPlay,
    setShowHowToPlay,
    showNotes,
    openNotes,
    setShowNotes,
    showHistory,
    setShowHistory,
    heldDrinkId,
    offeredDrinkId,
    discoveredClueIds,
    drinkHistory,
    drinksAttempted,
    reactionStage,
    deomsMood,
    captionText,
    outburstText,
    veryBadFlash,
    muted,
    toggleMute,
    startGame,
    resetGame,
    selectDrink,
    offerOrTalkToDeoms,
  };
}
