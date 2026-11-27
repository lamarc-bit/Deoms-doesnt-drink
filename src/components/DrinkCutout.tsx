import { Drink } from '../types/game';

interface DrinkCutoutProps {
  drink: Drink;
  size?: 'compact' | 'shelf' | 'offered';
}

const CUTOUT_CLIPS: Record<string, string> = {
  'tropical-fizz': 'polygon(4% 1%, 96% 0%, 99% 97%, 2% 99%)',
  'ghent-tonic': 'polygon(2% 2%, 95% 0%, 98% 98%, 5% 96%)',
  'flanders-berry': 'polygon(6% 0%, 94% 3%, 97% 99%, 1% 96%)',
  'warm-cherry-fizz': 'polygon(1% 3%, 98% 1%, 95% 97%, 3% 99%)',
  'atomium-espresso': 'polygon(3% 0%, 97% 4%, 99% 96%, 0% 98%)',
  'cobble-bitter': 'polygon(5% 2%, 96% 0%, 94% 98%, 2% 95%)',
};

/**
 * Renders a fictional European drink as a scanned/photocopied magazine cut-out
 * with imperfect scissor edges, halftone grain, and realistic European packaging details.
 */
export function DrinkCutout({ drink, size = 'shelf' }: DrinkCutoutProps) {
  const scale = size === 'offered' ? 1.45 : size === 'compact' ? 0.62 : 1;
  const clip = CUTOUT_CLIPS[drink.id] ?? 'polygon(2% 1%, 98% 0%, 97% 99%, 1% 98%)';

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center bg-[#F7F4EC] p-1.5 shadow-[1px_2px_0px_rgba(17,17,17,0.2)]"
      style={{
        clipPath: clip,
        width: `${Math.round(74 * scale)}px`,
        height: `${Math.round(96 * scale)}px`,
      }}
    >
      {/* Subtle photocopy halftone paper texture */}
      <div className="zine-halftone pointer-events-none absolute inset-0 opacity-65" />

      <svg
        viewBox="0 0 84 112"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`cyl-${drink.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
            <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {drink.container === 'bottle' && (
          <g>
            {/* Heavy amber-tinted Belgian juice bottle */}
            <path
              d="M35 8H49V26L61 42V101C61 104 58 106 55 106H29C26 106 23 104 23 101V42L35 26V8Z"
              fill={drink.secondaryColor}
              stroke="#111111"
              strokeWidth="1.4"
            />
            <path
              d="M35 8H49V26L61 42V101C61 104 58 106 55 106H29C26 106 23 104 23 101V42L35 26V8Z"
              fill={`url(#cyl-${drink.id})`}
            />
            {/* Crown cap */}
            <rect x="33.5" y="5" width="17" height="5" fill="#D1D5DB" stroke="#111111" strokeWidth="1.2" />
            {/* Paper wrap label */}
            <rect x="24" y="49" width="36" height="39" fill={drink.primaryColor} stroke="#111111" strokeWidth="1.2" />
            <rect x="24" y="49" width="36" height="10" fill={drink.accentColor} />
            <text x="42" y="56.5" textAnchor="middle" fill="#111111" fontSize="5.5" fontWeight="800" fontFamily="Archivo, sans-serif">
              FLANDERS
            </text>
            <text x="42" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="900" fontFamily="Archivo, sans-serif">
              BERRY
            </text>
            <text x="42" y="79" textAnchor="middle" fill={drink.accentColor} fontSize="4.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {drink.volumeLabel} · STILL
            </text>
          </g>
        )}

        {drink.container === 'thermos' && (
          <g>
            {/* Squat European steel espresso tin */}
            <rect
              x="21"
              y="32"
              width="42"
              height="68"
              rx="2"
              fill={drink.primaryColor}
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect x="21" y="32" width="42" height="68" rx="2" fill={`url(#cyl-${drink.id})`} />
            <rect x="21" y="52" width="42" height="30" fill={drink.secondaryColor} />
            {/* Metallic pull-ring top */}
            <rect x="20" y="28" width="44" height="6" fill="#9CA3AF" stroke="#111111" strokeWidth="1.2" />
            <text x="42" y="64" textAnchor="middle" fill={drink.accentColor} fontSize="6.5" fontWeight="900" fontFamily="Archivo, sans-serif">
              ATOMIUM
            </text>
            <text x="42" y="73" textAnchor="middle" fill="#F3F0E8" fontSize="5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HOT ESPRESSO
            </text>
            {/* Subtle steam curl */}
            <path d="M35 22C33 17 38 15 36 10" stroke="#4B5563" strokeWidth="1.3" fill="none" />
            <path d="M47 23C45 18 50 15 48 10" stroke="#4B5563" strokeWidth="1.3" fill="none" />
          </g>
        )}

        {drink.container === 'slim-can' && (
          <g>
            {/* Tall European 25cl slim can */}
            <rect
              x="26"
              y="12"
              width="32"
              height="92"
              rx="3"
              fill={drink.primaryColor}
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect x="26" y="12" width="32" height="92" rx="3" fill={`url(#cyl-${drink.id})`} />
            {/* Angled Euro label band */}
            <polygon points="26,34 58,26 58,56 26,64" fill={drink.secondaryColor} />
            <ellipse cx="42" cy="12.5" rx="15" ry="3" fill="#E5E7EB" stroke="#111111" strokeWidth="1.2" />
            <rect x="26" y="100" width="32" height="4" fill="#9CA3AF" />
            <text
              x="42"
              y="46"
              textAnchor="middle"
              fill={drink.accentColor}
              fontSize="6.2"
              fontWeight="900"
              fontFamily="Archivo, sans-serif"
            >
              {drink.id === 'ghent-tonic' ? 'GHENT' : 'COBBLE'}
            </text>
            <text
              x="42"
              y="55"
              textAnchor="middle"
              fill={drink.accentColor}
              fontSize="5.2"
              fontWeight="800"
              fontFamily="Archivo, sans-serif"
            >
              {drink.id === 'ghent-tonic' ? 'TONIC' : 'BITTER'}
            </text>
            {/* Mini barcode strip */}
            <rect x="33" y="76" width="18" height="10" fill="#F3F0E8" />
            <path d="M35 77V85M37 77V85M40 77V85M42 77V85M45 77V85M48 77V85" stroke="#111111" strokeWidth="1" />
          </g>
        )}

        {drink.container === 'can' && (
          <g>
            {/* Classic 50cl / 33cl European beverage can */}
            <rect
              x="21"
              y="14"
              width="42"
              height="88"
              rx="4"
              fill={drink.primaryColor}
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect x="21" y="14" width="42" height="88" rx="4" fill={`url(#cyl-${drink.id})`} />
            <rect x="21" y="42" width="42" height="30" fill={drink.secondaryColor} />
            <ellipse cx="42" cy="14.5" rx="20" ry="3.4" fill="#E5E7EB" stroke="#111111" strokeWidth="1.2" />
            <rect x="22" y="98" width="40" height="4" fill="#9CA3AF" />
            <text
              x="42"
              y="55"
              textAnchor="middle"
              fill="#F3F0E8"
              fontSize="6.5"
              fontWeight="900"
              fontFamily="Archivo, sans-serif"
            >
              {drink.id === 'tropical-fizz' ? 'TROPICAL' : 'CHERRY'}
            </text>
            <text
              x="42"
              y="64"
              textAnchor="middle"
              fill={drink.accentColor}
              fontSize="6"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              {drink.id === 'tropical-fizz' ? 'FIZZ 50cl' : 'POP 33cl'}
            </text>
            <rect x="30" y="79" width="24" height="9" fill="#F3F0E8" />
            <path d="M33 80V87M36 80V87M39 80V87M43 80V87M47 80V87M50 80V87" stroke="#111111" strokeWidth="1" />
          </g>
        )}
      </svg>
    </div>
  );
}
