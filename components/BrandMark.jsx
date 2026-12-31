import { CRESCENT_PATH, STAR_PATH } from "@/lib/art";

/** Circular emerald-and-gold crescent star mark used in the navbar and footer. */
export default function BrandMark({ className = "", id = "main" }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${className}`}>
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`bm-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B7540" />
            <stop offset="55%" stopColor="#01411C" />
            <stop offset="100%" stopColor="#01160A" />
          </linearGradient>
          <linearGradient id={`bm-gold-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF6CE" />
            <stop offset="48%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#C8960C" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill={`url(#bm-bg-${id})`} stroke={`url(#bm-gold-${id})`} strokeWidth="1.8" />
        <circle
          cx="32"
          cy="32"
          r="25.5"
          fill="none"
          stroke="rgba(255,215,0,0.3)"
          strokeWidth="0.8"
          strokeDasharray="1.5 4"
        />
        <g transform="translate(32 32) scale(0.335) translate(-99 -97)">
          <path d={CRESCENT_PATH} fill={`url(#bm-gold-${id})`} />
          <path d={STAR_PATH} fill="#FFE680" />
        </g>
      </svg>
    </span>
  );
}
