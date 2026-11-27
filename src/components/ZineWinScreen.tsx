import { CLUES } from '../data/clues';
import { DRINKS } from '../data/drinks';
import { DrinkCutout } from './DrinkCutout';

const PHOTO_URL =
  '/assets/aistudio/797336859_28065763956437381_7107071305734988518_n_4b643b59.jpg';

interface ZineWinScreenProps {
  drinksAttempted: number;
  cluesFound: number;
  onPlayAgain: () => void;
}

export function ZineWinScreen({
  drinksAttempted,
  cluesFound,
  onPlayAgain,
}: ZineWinScreenProps) {
  const winningDrink = DRINKS[0];

  return (
    <div className="flex min-h-full w-full items-center justify-center bg-[#F3F0E8] p-4 md:p-8">
      <main className="grid w-full max-w-4xl grid-cols-1 border-2 border-[#111111] bg-[#F3F0E8] md:grid-cols-12">
        {/* Left: Photo + Accepted Cut-Out Can */}
        <div className="relative aspect-[4/4.7] max-h-[500px] w-full overflow-hidden border-b-2 border-[#111111] bg-[#D6D4CE] md:col-span-5 md:border-b-0 md:border-r-2">
          <img
            src={PHOTO_URL}
            alt="Deoms on a Brussels street"
            className="h-full w-full scale-[1.12] object-cover object-[54%_48%] grayscale-[15%] contrast-105"
          />
          <div className="photo-grain pointer-events-none absolute inset-0 opacity-45" />
          <div className="absolute bottom-4 right-4 rotate-3">
            <DrinkCutout drink={winningDrink} size="shelf" />
          </div>
        </div>

        {/* Right: Editorial Completion Summary */}
        <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-10">
          <div>
            <div className="mb-5 border-b border-[#111111] pb-2 font-mono text-xs font-bold tracking-wider text-[#6B7280]">
              CASE CLOSED · BRUSSELS
            </div>

            <h1
              className="mb-3 text-3xl leading-[0.98] font-black tracking-tight text-[#111111] uppercase md:text-4xl"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              DEOMS DRANK SOMETHING
            </h1>

            <blockquote className="mb-8 border-y border-[#111111]/25 py-4 text-lg font-bold text-[#162032]">
              “I still don&apos;t like drinking.” — Deoms
            </blockquote>

            <div className="mb-8 grid grid-cols-2 gap-4 border-b border-[#111111]/25 pb-6">
              <div>
                <div className="font-mono text-[11px] font-bold text-[#6B7280] uppercase">
                  Drinks attempted
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#111111] tabular-nums">
                  {drinksAttempted}
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] font-bold text-[#6B7280] uppercase">
                  Clues checked
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#111111] tabular-nums">
                  {cluesFound} / {CLUES.length}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onPlayAgain}
              className="cursor-pointer border-2 border-[#111111] bg-[#162032] px-6 py-3 font-mono text-sm font-bold tracking-wider text-[#F3F0E8] transition-colors hover:bg-[#111111] whitespace-nowrap shrink-0"
            >
              [ PLAY AGAIN ]
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
