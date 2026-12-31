export const CRESCENT_PATH =
  "M 87.44 29.1 A 72 72 0 1 0 168.14 123.26 A 62 62 0 0 1 87.44 29.1 Z";

export function starPath(cx, cy, outer, inner, points = 5) {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return `${d}Z`;
}

export const STAR_PATH = starPath(148, 68, 17, 6.8);

/** Inline Pakistan flag for crisp rendering on every platform (no emoji font needed). */
export function PakistanFlag({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      role="img"
      aria-label="Flag of Pakistan"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <clipPath id="pk-flag-clip">
          <rect width="60" height="40" rx="5" />
        </clipPath>
        <linearGradient id="pk-flag-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A6B33" />
          <stop offset="55%" stopColor="#01411C" />
          <stop offset="100%" stopColor="#012D13" />
        </linearGradient>
        <linearGradient id="pk-flag-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <g clipPath="url(#pk-flag-clip)">
        <rect width="60" height="40" fill="#F7F7F2" />
        <rect x="15" width="45" height="40" fill="url(#pk-flag-green)" />
        {/* Crescent */}
        <circle cx="36.2" cy="20.6" r="9" fill="#FFFFFF" />
        <circle cx="39.1" cy="18.9" r="7.5" fill="#025D27" />
        {/* Star */}
        <path
          d={starPath(43.6, 14.4, 3.7, 1.5)}
          fill="#FFFFFF"
          transform="rotate(-18 43.6 14.4)"
        />
        <rect width="60" height="40" fill="url(#pk-flag-shine)" />
      </g>
    </svg>
  );
}
