import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DeomsPhotoStage } from './components/DeomsPhotoStage';
import { DrinkCutout } from './components/DrinkCutout';
import { ZineStartScreen } from './components/ZineStartScreen';
import { ZineWinScreen } from './components/ZineWinScreen';
import { CLUES } from './data/clues';
import { DRINKS, DRINK_MAP } from './data/drinks';
import { useGameState } from './state/useGameState';

export default function App() {
  const {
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
    captionText,
    outburstText,
    veryBadFlash,
    muted,
    toggleMute,
    startGame,
    resetGame,
    selectDrink,
    offerOrTalkToDeoms,
  } = useGameState();

  const [drinkPage, setDrinkPage] = useState<0 | 1>(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showNotes) setShowNotes(false);
        if (showHistory) setShowHistory(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setShowHistory, setShowNotes, showHistory, showNotes]);

  if (screen === 'start') {
    return (
      <ZineStartScreen
        showHowToPlay={showHowToPlay}
        onOpenHowToPlay={() => setShowHowToPlay(true)}
        onCloseHowToPlay={() => setShowHowToPlay(false)}
        onStartGame={startGame}
      />
    );
  }

  if (screen === 'won') {
    return (
      <ZineWinScreen
        drinksAttempted={drinksAttempted}
        cluesFound={discoveredClueIds.length}
        onPlayAgain={() => {
          setDrinkPage(0);
          resetGame('playing');
        }}
      />
    );
  }

  const selectedDrink = heldDrinkId ? DRINK_MAP[heldDrinkId] ?? null : null;
  const visibleDrinks = drinkPage === 0 ? DRINKS.slice(0, 4) : DRINKS.slice(2, 6);

  const isReactionLocked =
    reactionStage === 'normal-pause' ||
    reactionStage === 'bad-beat1' ||
    reactionStage === 'partial-zoom' ||
    reactionStage === 'almost-zoom' ||
    reactionStage.startsWith('win-');

  return (
    <div className="flex min-h-full w-full flex-col bg-[#F3F0E8] text-[#111111]">
      {/* Minimal Editorial Masthead */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111111] px-4 py-2.5 md:px-6">
        <span
          className="text-base font-black tracking-tight text-[#111111] uppercase md:text-lg whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          DEOMS DOESN&apos;T DRINK
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openNotes}
            className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-3 py-1 font-mono text-xs font-bold text-[#111111] hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
          >
            [ NOTES ]
          </button>

          <button
            type="button"
            onClick={() => setShowHistory(true)}
            className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-3 py-1 font-mono text-xs font-bold text-[#111111] hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
          >
            [ DRINK HISTORY ]
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-3 py-1 font-mono text-xs font-bold text-[#111111] hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
          >
            {muted ? '[ SOUND: OFF ]' : '[ SOUND: ON ]'}
          </button>

          <button
            type="button"
            onClick={() => {
              setDrinkPage(0);
              resetGame('playing');
            }}
            className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-3 py-1 font-mono text-xs font-bold text-[#111111] hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
          >
            [ RESET ]
          </button>
        </div>
      </header>

      {/* Main Three-Element Zine Layout: 1. Deoms Photo | 2. Reaction Area + 3. Drink Choices */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-6 p-4 md:grid-cols-12 md:items-center md:p-6">
        {/* 1. Deoms Photo (Dominant, Clean, Zero Map Markers) */}
        <section className="flex justify-center md:col-span-6">
          <DeomsPhotoStage
            offeredDrinkId={offeredDrinkId}
            reactionStage={reactionStage}
            outburstText={outburstText}
            veryBadFlash={veryBadFlash}
            onOfferOrTalk={offerOrTalkToDeoms}
          />
        </section>

        {/* Right Column: 2. Prominent Reaction Area + 3. Compact 2x2 Drink Choices */}
        <section className="flex flex-col gap-5 md:col-span-6">
          {/* 2. Reaction Area */}
          <div className="border-2 border-[#111111] bg-[#FAF8F3] p-5">
            <div className="mb-1.5 font-mono text-xs font-bold tracking-widest text-[#6B7280] uppercase">
              DEOMS
            </div>
            <p
              className="text-2xl leading-tight font-black tracking-tight text-[#111111] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              “{captionText}”
            </p>
          </div>

          {/* 3. Compact 2x2 Drink Choices (4 at a time) */}
          <div>
            <div className="mb-2 flex items-center justify-between border-b border-[#111111] pb-1.5">
              <h2
                className="text-xs font-black tracking-wider text-[#111111] uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                DRINKS ({drinkPage === 0 ? '1–4' : '3–6'} OF 6)
              </h2>
              <button
                type="button"
                onClick={() => setDrinkPage((prev) => (prev === 0 ? 1 : 0))}
                className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#111111] hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
              >
                {drinkPage === 0 ? '[ MORE DRINKS → ]' : '[ ← EARLIER DRINKS ]'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {visibleDrinks.map((drink) => {
                const isSelected = heldDrinkId === drink.id;
                return (
                  <button
                    key={drink.id}
                    type="button"
                    disabled={isReactionLocked}
                    onClick={() => selectDrink(drink.id)}
                    className={`flex cursor-pointer items-center gap-3 border p-2.5 text-left transition-colors disabled:cursor-not-allowed ${
                      isSelected
                        ? 'border-2 border-[#111111] bg-[#E5E1D6]'
                        : 'border-[#111111]/40 bg-[#FAF8F3] hover:border-[#111111] hover:bg-[#EFECE3]'
                    }`}
                  >
                    <DrinkCutout drink={drink} size="compact" />
                    <div className="min-w-0">
                      <div
                        className="truncate text-xs font-black tracking-tight text-[#111111] uppercase"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {drink.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] leading-snug text-[#6B7280]">
                        {drink.properties.join(' · ')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Selected Drink Readout + Offer Action */}
          <div className="flex flex-col justify-between gap-4 border-2 border-[#111111] bg-[#F3F0E8] p-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                SELECTED DRINK
              </div>
              {selectedDrink ? (
                <>
                  <div
                    className="mt-0.5 text-lg font-black tracking-tight text-[#111111] uppercase"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {selectedDrink.name}
                  </div>
                  <div className="font-mono text-xs text-[#162032]">
                    {selectedDrink.properties.join(' · ')}
                  </div>
                </>
              ) : (
                <div className="mt-0.5 text-sm font-medium text-[#6B7280]">
                  None — choose a drink above.
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={isReactionLocked}
              onClick={offerOrTalkToDeoms}
              className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#F3F0E8] transition-colors hover:bg-[#111111] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {reactionStage === 'win-celebrate' ? '[ NEXT ROUND ]' : '[ OFFER TO DEOMS ]'}
            </button>
          </div>
        </section>
      </main>

      {/* Street Notes Overlay (Overheard Clues) */}
      {showNotes && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notes-title"
          onClick={() => setShowNotes(false)}
        >
          <div
            className="w-full max-w-lg border-2 border-[#111111] bg-[#F3F0E8] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#111111] pb-3">
              <div>
                <h2
                  id="notes-title"
                  className="text-xl font-black text-[#111111] uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  STREET NOTES
                </h2>
                <div className="font-mono text-xs text-[#6B7280]">
                  OVERHEARD ABOUT DEOMS
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                aria-label="Close notes"
                className="cursor-pointer border border-[#111111] p-1 hover:bg-[#111111] hover:text-[#F3F0E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-5 space-y-3">
              {CLUES.map((clue, index) => (
                <div
                  key={clue.id}
                  className="border border-[#111111] bg-[#FAF8F3] p-3"
                >
                  <div className="mb-1 font-mono text-[11px] font-bold text-[#6B7280] uppercase">
                    0{index + 1} · {clue.sourceLabel}
                  </div>
                  <div className="text-sm font-bold text-[#111111]">
                    {clue.shortSummary}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#111111]/80">
                    {clue.fullText}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-4 py-2 font-mono text-xs font-bold text-[#F3F0E8]"
              >
                [ CLOSE ]
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drink History Overlay */}
      {showHistory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-title"
          onClick={() => setShowHistory(false)}
        >
          <div
            className="w-full max-w-lg border-2 border-[#111111] bg-[#F3F0E8] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#111111] pb-3">
              <div>
                <h2
                  id="history-title"
                  className="text-xl font-black text-[#111111] uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  DRINK HISTORY
                </h2>
                <div className="font-mono text-xs text-[#6B7280]">
                  TOTAL ATTEMPTS: {drinksAttempted}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                aria-label="Close drink history"
                className="cursor-pointer border border-[#111111] p-1 hover:bg-[#111111] hover:text-[#F3F0E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {drinkHistory.length === 0 ? (
              <p className="mb-6 border border-dashed border-[#6B7280] p-4 text-sm text-[#6B7280]">
                No drinks offered yet. Choose a drink and click [ OFFER TO DEOMS ].
              </p>
            ) : (
              <div className="mb-5 max-h-72 space-y-2.5 overflow-y-auto pr-1">
                {drinkHistory.map((entry) => (
                  <div
                    key={entry.attemptNumber}
                    className="border border-[#111111] bg-[#FAF8F3] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black uppercase">
                        #{entry.attemptNumber} {entry.drinkName}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase text-[#162032]">
                        {entry.outcome}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
                      {entry.properties.join(' · ')}
                    </div>
                    <p className="mt-1.5 text-xs text-[#111111]">
                      “{entry.reactionText}”
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-4 py-2 font-mono text-xs font-bold text-[#F3F0E8]"
              >
                [ CLOSE ]
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
