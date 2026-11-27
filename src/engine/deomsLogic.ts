import { DRINK_MAP, evaluateDrinkProperties } from '../data/drinks';
import { DeomsMood, DialogueState } from '../types/game';

const NO_DRINK_LINES = [
  "You haven't even brought me anything.",
  "I don't like to drink. Also, your hands are literally empty.",
  "Are you offering me air? Because I'm still saying no.",
];

const NORMAL_REFUSAL_LINES = [
  "I don't like to drink.",
  "You're really committed to this, aren't you?",
  "Why would you think I'd drink that?",
];

function pickNonRepeatingLine(pool: string[], lastLine: string | null): string {
  const filtered = pool.filter((line) => line !== lastLine);
  const source = filtered.length > 0 ? filtered : pool;
  return source[Math.floor(Math.random() * source.length)];
}

export type ReactionTier =
  | 'normal'
  | 'bad'
  | 'very-bad'
  | 'partial'
  | 'almost'
  | 'win';

export interface DeomsInteractionResult {
  dialogue: DialogueState;
  lineUsed: string;
  beat1Text?: string;
  outburst?: string;
  reactionTier: ReactionTier;
  countedAttempt: boolean;
  isWin: boolean;
}

/**
 * Selects Deoms' reaction tier, beat lines, and dry zine typography
 * based strictly on how well the offered drink matches Cold + Fruity + Fizzy.
 */
export function evaluateDeomsInteraction(
  heldDrinkId: string | null,
  lastDeomsLine: string | null,
  emptyTalkCount: number
): DeomsInteractionResult {
  // Normal refusal (no drink held)
  if (!heldDrinkId) {
    const line =
      emptyTalkCount === 0
        ? "I don't like to drink."
        : pickNonRepeatingLine(NO_DRINK_LINES, lastDeomsLine);

    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: [line],
        currentLineIndex: 0,
        mood: 'unimpressed',
      },
      lineUsed: line,
      reactionTier: 'normal',
      countedAttempt: false,
      isWin: false,
    };
  }

  const drink = DRINK_MAP[heldDrinkId];
  if (!drink) {
    const line = pickNonRepeatingLine(NORMAL_REFUSAL_LINES, lastDeomsLine);
    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: [line],
        currentLineIndex: 0,
        mood: 'unimpressed',
      },
      lineUsed: line,
      reactionTier: 'normal',
      countedAttempt: false,
      isWin: false,
    };
  }

  const evalResult = evaluateDrinkProperties(drink);

  // 1. Correct drink (3/3: Cold + Fruity + Fizzy)
  if (evalResult.isMatch) {
    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: ['...fine.', 'One sip.', "I still don't like drinking."],
        currentLineIndex: 0,
        mood: 'impressed',
        triggersWinOnClose: true,
      },
      lineUsed: '...fine. One sip.',
      outburst: '“…fine.”',
      reactionTier: 'win',
      countedAttempt: true,
      isWin: true,
    };
  }

  // 2. Very Bad drink (0/3 preferred properties, e.g. Atomium Espresso: Warm + Still + Bitter)
  if (evalResult.matchedCount === 0) {
    const line = "I'm not drinking that.";
    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: [line],
        currentLineIndex: 0,
        mood: 'disgusted',
        outburst: 'NO.',
      },
      lineUsed: line,
      outburst: 'NO.',
      reactionTier: 'very-bad',
      countedAttempt: true,
      isWin: false,
    };
  }

  // 3. Bad drink (Warm mismatch OR Cold+Still+Bitter 1/3)
  if (evalResult.isWarm || evalResult.matchedCount === 1) {
    const beat2 = evalResult.isWarm ? 'Warm? Absolutely not.' : 'Absolutely not.';
    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: ['What is that?', beat2],
        currentLineIndex: 0,
        mood: 'disgusted',
        outburst: 'ABSOLUTELY NOT.',
      },
      lineUsed: beat2,
      beat1Text: 'What is that?',
      outburst: 'ABSOLUTELY NOT.',
      reactionTier: 'bad',
      countedAttempt: true,
      isWin: false,
    };
  }

  // 4. Almost Correct (Cold + Fruity, missing Fizzy -> Flanders Berry Still)
  if (!evalResult.isBitter && evalResult.matchedCount === 2) {
    const beat2 = '…maybe. Needs some fizz though.';
    return {
      dialogue: {
        speaker: 'Deoms',
        title: 'DEOMS',
        lines: ['Where did you get that?', beat2],
        currentLineIndex: 0,
        mood: 'interested',
        outburst: '“…wait.”',
      },
      lineUsed: beat2,
      beat1Text: 'Where did you get that?',
      outburst: '“…wait.”',
      reactionTier: 'almost',
      countedAttempt: true,
      isWin: false,
    };
  }

  // 5. Partial Match (2/3 properties, e.g. Ghent Tonic: Cold + Fizzy, but Bitter)
  const partialLine = evalResult.isBitter
    ? "…that one's actually not terrible. Too bitter, though."
    : "…that one's actually not terrible. Something's missing.";
  const mood: DeomsMood = 'suspicious';

  return {
    dialogue: {
      speaker: 'Deoms',
      title: 'DEOMS',
      lines: ['…wait.', partialLine],
      currentLineIndex: 0,
      mood,
      outburst: '“…wait.”',
    },
    lineUsed: partialLine,
    beat1Text: '…wait.',
    outburst: '“…wait.”',
    reactionTier: 'partial',
    countedAttempt: true,
    isWin: false,
  };
}
