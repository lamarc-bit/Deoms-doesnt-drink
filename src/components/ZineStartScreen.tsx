import { X } from 'lucide-react';
import { DRINKS } from '../data/drinks';
import { DrinkCutout } from './DrinkCutout';

const PHOTO_URL =
  '/assets/aistudio/797336859_28065763956437381_7107071305734988518_n_4b643b59.jpg';

interface ZineStartScreenProps {
  showHowToPlay: boolean;
  onOpenHowToPlay: () => void;
  onCloseHowToPlay: () => void;
  onStartGame: () => void;
}

export function ZineStartScreen({
  showHowToPlay,
  onOpenHowToPlay,
  onCloseHowToPlay,
  onStartGame,
}: ZineStartScreenProps) {
  return (
    <div className="flex min-h-full w-full items-center justify-center bg-[#F3F0E8] p-4 md:p-8">
      <main className="grid w-full max-w-5xl grid-cols-1 border-2 border-[#111111] bg-[#F3F0E8] md:grid-cols-12">
        {/* Left: Framed Brussels Street Photograph */}
        <div className="relative aspect-[3/4] max-h-[560px] w-full overflow-hidden border-b-2 border-[#111111] bg-[#D6D4CE] md:col-span-6 md:border-b-0 md:border-r-2">
          <img
            src={PHOTO_URL}
            alt="Deoms on a Brussels street holding two cans and balancing one on his head"
            className="h-full w-full object-cover"
          />
          <div className="photo-grain pointer-events-none absolute inset-0 opacity-45" />
          <div className="absolute bottom-3 left-3 border border-[#111111] bg-[#F3F0E8] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#111111]">
            FIG. 01 — BRUSSELS STREET, EVENING
          </div>
        </div>

        {/* Right: Blunt Editorial Masthead & Actions */}
        <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-10">
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-[#111111] pb-3 font-mono text-xs font-bold tracking-wider text-[#6B7280]">
              <span>ISSUE 01</span>
              <span>ONE LEVEL · 5–10 MIN</span>
            </div>

            <h1
              className="mb-4 text-4xl leading-[0.95] font-black tracking-tight text-[#111111] uppercase md:text-5xl"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              DEOMS DOESN&apos;T DRINK
            </h1>

            <p className="mb-6 text-sm leading-relaxed text-[#111111]/85 md:text-base">
              He says he doesn&apos;t like to drink. He is currently holding two cans and
              balancing a third on his head. Inspect the street, uncover three clues, and
              find the one drink he will willingly accept.
            </p>

            {/* Sample Cut-Out Cans */}
            <div className="mb-8 flex items-center gap-4 border-y border-[#111111]/20 py-4">
              <div className="-rotate-3">
                <DrinkCutout drink={DRINKS[5]} size="shelf" />
              </div>
              <div className="rotate-2">
                <DrinkCutout drink={DRINKS[0]} size="shelf" />
              </div>
              <div className="-rotate-2">
                <DrinkCutout drink={DRINKS[1]} size="shelf" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartGame}
              className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-6 py-3 font-mono text-sm font-bold tracking-wider text-[#F3F0E8] transition-colors hover:bg-[#111111] whitespace-nowrap shrink-0"
            >
              [ START GAME ]
            </button>

            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="cursor-pointer border-2 border-[#111111] bg-[#F3F0E8] px-5 py-3 font-mono text-sm font-bold tracking-wider text-[#111111] transition-colors hover:bg-[#E5E1D6] whitespace-nowrap shrink-0"
            >
              [ HOW TO PLAY ]
            </button>
          </div>
        </div>
      </main>

      {showHowToPlay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-to-play-title"
          onClick={onCloseHowToPlay}
        >
          <div
            className="w-full max-w-lg border-2 border-[#111111] bg-[#F3F0E8] p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#111111] pb-3">
              <h2
                id="how-to-play-title"
                className="text-xl font-black tracking-tight text-[#111111] uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                HOW TO PLAY
              </h2>
              <button
                type="button"
                onClick={onCloseHowToPlay}
                aria-label="Close How to Play"
                className="cursor-pointer border border-[#111111] bg-[#F3F0E8] p-1 text-[#111111] hover:bg-[#111111] hover:text-[#F3F0E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="mb-6 space-y-3 text-sm leading-relaxed text-[#111111]">
              <li>
                <span className="font-mono font-bold">01. CHOOSE A DRINK</span> — Browse the
                compact drink list, check each drink&apos;s properties, and select one.
              </li>
              <li>
                <span className="font-mono font-bold">02. OFFER TO DEOMS</span> — Click{' '}
                <span className="font-mono font-bold">[ OFFER TO DEOMS ]</span> (or click Deoms)
                and watch how he reacts.
              </li>
              <li>
                <span className="font-mono font-bold">03. READ STREET NOTES</span> — Open{' '}
                <span className="font-mono font-bold">[ NOTES ]</span> to review overheard
                clues about what Deoms actually likes.
              </li>
            </ul>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onCloseHowToPlay}
                className="cursor-pointer border border-[#111111] bg-[#F3F0E8] px-4 py-2 font-mono text-xs font-bold text-[#111111] hover:bg-[#E5E1D6]"
              >
                [ CLOSE ]
              </button>
              <button
                type="button"
                onClick={onStartGame}
                className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-5 py-2 font-mono text-xs font-bold text-[#F3F0E8] hover:bg-[#111111]"
              >
                [ START GAME ]
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
