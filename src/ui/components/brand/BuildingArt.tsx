/**
 * Decorative SVG of a modern commercial building cluster. Pure vector — no
 * external image, no layout shift — and themes via the surrounding palette.
 */
export function BuildingArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 380"
      className={className}
      role="img"
      aria-label="Ilustración de edificios comerciales"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f94cd" stopOpacity="0.28" />
          <stop offset="1" stopColor="#4f94cd" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="towerA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6ba9dd" />
          <stop offset="1" stopColor="#2f6090" />
        </linearGradient>
        <linearGradient id="towerB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15355a" />
          <stop offset="1" stopColor="#0b2545" />
        </linearGradient>
      </defs>

      {/* Sky glow */}
      <rect x="0" y="0" width="480" height="380" rx="28" fill="url(#sky)" />

      {/* Back tower */}
      <rect x="60" y="92" width="120" height="232" rx="8" fill="url(#towerB)" />
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 3 }).map((_, col) => (
          <rect
            key={`b-${row}-${col}`}
            x={76 + col * 32}
            y={112 + row * 26}
            width="18"
            height="14"
            rx="2"
            fill="#6ba9dd"
            opacity={0.55}
          />
        )),
      )}

      {/* Front glass tower */}
      <rect x="196" y="44" width="150" height="280" rx="10" fill="url(#towerA)" />
      <rect x="196" y="44" width="150" height="280" rx="10" fill="#ffffff" opacity="0.06" />
      {Array.from({ length: 10 }).map((_, row) =>
        Array.from({ length: 4 }).map((_, col) => (
          <rect
            key={`f-${row}-${col}`}
            x={210 + col * 32}
            y={64 + row * 25}
            width="22"
            height="15"
            rx="2"
            fill="#eaf2fb"
            opacity={(row + col) % 3 === 0 ? 0.95 : 0.6}
          />
        )),
      )}

      {/* Side low-rise */}
      <rect x="356" y="170" width="78" height="154" rx="8" fill="url(#towerB)" />
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 2 }).map((_, col) => (
          <rect
            key={`s-${row}-${col}`}
            x={368 + col * 30}
            y={188 + row * 26}
            width="18"
            height="14"
            rx="2"
            fill="#6ba9dd"
            opacity={0.5}
          />
        )),
      )}

      {/* Ground line */}
      <rect x="40" y="322" width="400" height="6" rx="3" fill="#4f94cd" opacity="0.35" />

      {/* Verification badge */}
      <g transform="translate(330 70)">
        <circle r="34" fill="#25d366" />
        <circle r="34" fill="#ffffff" opacity="0.12" />
        <path
          d="M-15 1 L-5 12 L16 -11"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
