import { DRINK_MAP } from '../data/drinks';
import { ReactionStage } from '../types/game';
import { DrinkCutout } from './DrinkCutout';

const PHOTO_URL =
  '/assets/aistudio/797336859_28065763956437381_7107071305734988518_n_4b643b59.jpg';

interface DeomsPhotoStageProps {
  offeredDrinkId: string | null;
  reactionStage: ReactionStage;
  outburstText: string | null;
  veryBadFlash: boolean;
  onOfferOrTalk: () => void;
}

export function DeomsPhotoStage({
  offeredDrinkId,
  reactionStage,
  outburstText,
  veryBadFlash,
  onOfferOrTalk,
}: DeomsPhotoStageProps) {
  const offeredDrink = offeredDrinkId ? DRINK_MAP[offeredDrinkId] ?? null : null;

  /**
   * Tighter framing centered on Deoms (keeping his balanced head-can, face,
   * jacket, and street cans dominant while preserving the Brussels street
   * buildings, tree, zebra crossing, and street bin in the background).
   * Frame-level camera transforms communicate reactions without altering his face.
   */
  const getPhotoFrameStyle = () => {
    switch (reactionStage) {
      case 'bad-beat1':
      case 'bad-beat2':
        return {
          transformOrigin: '54% 48%',
          transform: 'scale(1.22)',
          transition: 'transform 220ms ease-out',
        };
      case 'very-bad':
        return {
          transformOrigin: '54% 48%',
          transform: 'scale(1.26) rotate(-1.7deg)',
          filter: 'saturate(0.35) contrast(1.08)',
          transition: 'transform 160ms ease-out, filter 160ms ease-out',
        };
      case 'partial-zoom':
      case 'partial-spoken':
        return {
          transformOrigin: '54% 48%',
          transform: 'scale(1.25)',
          transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        };
      case 'almost-zoom':
      case 'almost-spoken':
        return {
          transformOrigin: '55% 50%',
          transform: 'scale(1.27)',
          transition: 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
        };
      case 'win-approach':
        return {
          transformOrigin: '58% 53%',
          transform: 'scale(1.22)',
          transition: 'transform 450ms ease-out',
        };
      case 'win-hold':
      case 'win-fine':
      case 'win-onesip':
        return {
          transformOrigin: '60% 54%',
          transform: 'scale(1.36)',
          transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
        };
      case 'win-celebrate':
        return {
          transformOrigin: '55% 50%',
          transform: 'scale(1.24)',
          filter: 'contrast(1.06)',
          transition: 'transform 600ms ease-out, filter 400ms ease-out',
        };
      default:
        return {
          transformOrigin: '54% 50%',
          transform: 'scale(1.16)',
          transition: 'transform 380ms ease-out, filter 240ms ease-out',
        };
    }
  };

  const isDrinkHighlighted =
    reactionStage === 'partial-zoom' ||
    reactionStage === 'partial-spoken' ||
    reactionStage === 'almost-zoom' ||
    reactionStage === 'almost-spoken';

  const offeredDrinkMotionClass = (() => {
    switch (reactionStage) {
      case 'bad-beat1':
      case 'bad-beat2':
      case 'very-bad':
        return '-translate-x-8 -rotate-12 opacity-80';
      case 'partial-zoom':
      case 'partial-spoken':
        return 'translate-x-0 rotate-0 opacity-100';
      case 'almost-zoom':
      case 'almost-spoken':
        return 'translate-x-10 -translate-y-2 rotate-3 opacity-100';
      case 'win-approach':
        return 'translate-x-14 -translate-y-4 rotate-6 opacity-100';
      case 'win-hold':
      case 'win-fine':
      case 'win-onesip':
        return 'translate-x-24 -translate-y-12 rotate-12 opacity-100';
      case 'win-celebrate':
        return 'translate-x-28 -translate-y-16 rotate-6 opacity-100';
      default:
        return 'opacity-0';
    }
  })();

  const showDrinkProp =
    offeredDrink !== null &&
    reactionStage !== 'idle' &&
    reactionStage !== 'normal-pause' &&
    reactionStage !== 'normal-spoken';

  return (
    <div className="relative aspect-[4/4.7] w-full max-w-[540px] overflow-hidden border-2 border-[#111111] bg-[#D6D4CE]">
      {/* Untouched Real-World Photograph cropped closer onto Deoms */}
      <div
        className={`h-full w-full ${
          reactionStage === 'bad-beat1' ? 'animate-photo-shake' : ''
        }`}
        style={getPhotoFrameStyle()}
      >
        <img
          src={PHOTO_URL}
          alt="Deoms standing on a Brussels street holding cans and balancing a can on his head"
          className="block h-full w-full select-none object-cover object-[54%_48%]"
          draggable={false}
        />
      </div>

      {/* Brief Red-Tinted Flash on Very Bad Drink */}
      {veryBadFlash && (
        <div className="animate-very-bad-flash pointer-events-none absolute inset-0 z-10 bg-[#B91C1C] mix-blend-multiply" />
      )}

      {/* Subtle Photocopy Zine Grain Overlay */}
      <div className="photo-grain pointer-events-none absolute inset-0 opacity-40" />

      {/* Direct click on Deoms also triggers Offer / Talk */}
      <button
        type="button"
        onClick={onOfferOrTalk}
        aria-label="Talk to or offer drink to Deoms"
        style={{ left: '30%', top: '22%', width: '42%', height: '65%' }}
        className="absolute cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-[#F3F0E8]"
      />

      {/* Offered Drink Cut-Out Prop moving relative to Deoms */}
      {showDrinkProp && offeredDrink && (
        <div
          className={`pointer-events-none absolute bottom-[6%] left-[8%] z-20 transition-all duration-500 ease-out ${offeredDrinkMotionClass}`}
        >
          <div
            className={
              isDrinkHighlighted
                ? 'outline-2 outline-[#162032] outline-offset-2'
                : ''
            }
          >
            <DrinkCutout drink={offeredDrink} size="offered" />
          </div>
        </div>
      )}

      {/* Bold Dialogue Outbursts over the photograph (dialogue ONLY, zero map labels) */}
      {outburstText && (
        <div className="pointer-events-none absolute inset-x-4 top-[8%] z-30 flex justify-center">
          <div
            className="border-2 border-[#111111] bg-[#F3F0E8] px-4 py-2 text-center text-2xl font-black tracking-tight text-[#111111] uppercase sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {outburstText}
          </div>
        </div>
      )}
    </div>
  );
}
