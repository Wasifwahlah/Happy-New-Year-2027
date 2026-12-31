import { starPath } from "@/lib/art";

/** Tiny deterministic random generator so every scene renders identically. */
export function lcg(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Radial glow gradient definition — place inside <defs>. */
export function Glow({ id, color = "#D8B56A", opacity = 0.55 }) {
  return (
    <radialGradient id={id} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={color} stopOpacity={opacity} />
      <stop offset="42%" stopColor={color} stopOpacity={opacity * 0.36} />
      <stop offset="100%" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );
}

/** Twinkling star field. */
export function Stars({
  seed = 11,
  count = 80,
  minY = 12,
  maxY = 340,
  color = "#FFFFFF",
  opacity = 0.85,
}) {
  const rnd = lcg(seed);
  const stars = Array.from({ length: count }, (_, i) => {
    const big = rnd() > 0.86;
    return {
      i,
      x: +(rnd() * 900).toFixed(1),
      y: +(minY + rnd() * (maxY - minY)).toFixed(1),
      r: +(big ? 1.5 + rnd() * 1.2 : 0.5 + rnd() * 0.95).toFixed(2),
      o: +(0.28 + rnd() * 0.62).toFixed(2),
      d: +(rnd() * 4.2).toFixed(2),
      gold: rnd() > 0.78,
    };
  });
  return (
    <g aria-hidden="true">
      {stars.map((s) => (
        <circle
          key={s.i}
          className="lm-star"
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={s.gold ? "#F1DFAD" : color}
          opacity={+(s.o * opacity).toFixed(2)}
          style={{ animationDelay: `${s.d}s`, "--lm-base": +(s.o * opacity).toFixed(2) }}
        />
      ))}
    </g>
  );
}

/** Four-point sparkle. */
export function Sparkle4({ x, y, size = 8, color = "#F5E8C2", delay = 0, opacity = 0.9 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${(size / 10).toFixed(3)})`} aria-hidden="true">
      <path
        className="lm-sparkle"
        d="M 0 -10 C 1.4 -2.8 2.8 -1.4 10 0 C 2.8 1.4 1.4 2.8 0 10 C -1.4 2.8 -2.8 1.4 -10 0 C -2.8 -1.4 -1.4 -2.8 0 -10 Z"
        fill={color}
        opacity={opacity}
        style={{ animationDelay: `${delay}s` }}
      />
    </g>
  );
}

/** Animated firework burst drawn with SVG rays. */
export function Firework({
  x,
  y,
  r = 64,
  rays = 18,
  color = "#D8B56A",
  color2 = "#FFFFFF",
  delay = 0,
  duration = 4.4,
  seed = 3,
  core = true,
}) {
  const rnd = lcg(seed);
  const lines = Array.from({ length: rays }, (_, i) => {
    const angle = (i / rays) * Math.PI * 2 + (rnd() - 0.5) * 0.14;
    const len = r * (0.6 + rnd() * 0.4);
    const inner = len * (0.18 + rnd() * 0.16);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x1: +(cos * inner).toFixed(1),
      y1: +(sin * inner).toFixed(1),
      x2: +(cos * len).toFixed(1),
      y2: +(sin * len).toFixed(1),
      ex: +(cos * (len + 6)).toFixed(1),
      ey: +(sin * (len + 6)).toFixed(1),
      c: i % 3 === 0 ? color2 : color,
      w: i % 4 === 0 ? 2.1 : 1.3,
      drop: rnd() > 0.5,
    };
  });

  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <g
        className="lm-burst"
        style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
      >
        <circle r={r * 0.46} fill={color} opacity="0.1" />
        <circle r={r * 0.22} fill={color} opacity="0.16" />
        {lines.map((line, index) => (
          <g key={index}>
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={line.c}
              strokeWidth={line.w}
              strokeLinecap="round"
              opacity="0.9"
            />
            {line.drop && <circle cx={line.ex} cy={line.ey} r="1.7" fill={line.c} opacity="0.92" />}
          </g>
        ))}
        {core && <circle r="2.6" fill="#FFFFFF" />}
      </g>
    </g>
  );
}

/** Gold crescent-and-star emblem. */
export function CrescentStar({
  x,
  y,
  size = 24,
  color = "#D8B56A",
  glow = false,
  rotate = -12,
  opacity = 1,
}) {
  const scale = size / 100;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale.toFixed(3)}) rotate(${rotate})`}
      aria-hidden="true"
      opacity={opacity}
    >
      {glow && <circle cx="48" cy="50" r="62" fill={color} opacity="0.13" />}
      <path d="M 52 8 A 42 42 0 1 0 88 72 A 34 34 0 0 1 52 8 Z" fill={color} />
      <path d={starPath(72, 34, 16, 6.6)} fill={color} />
    </g>
  );
}

/** Festoon of glowing bulbs hanging along a quadratic curve. */
export function LightString({
  x1,
  y1,
  x2,
  y2,
  sag = 36,
  count = 12,
  colors = ["#D8B56A", "#A9C0D5", "#FFFFFF"],
  delay = 0,
  wire = "rgba(255,255,255,0.24)",
  bulb = 3.4,
}) {
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag * 2;
  const points = Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / (count + 1);
    const mt = 1 - t;
    return {
      x: +(mt * mt * x1 + 2 * mt * t * cx + t * t * x2).toFixed(1),
      y: +(mt * mt * y1 + 2 * mt * t * cy + t * t * y2).toFixed(1),
      c: colors[i % colors.length],
      d: +(delay + i * 0.14).toFixed(2),
    };
  });

  return (
    <g aria-hidden="true">
      <path
        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
        fill="none"
        stroke={wire}
        strokeWidth="1.4"
      />
      {points.map((point, index) => (
        <g key={index}>
          <circle
            cx={point.x}
            cy={point.y}
            r={bulb * 2.6}
            fill={point.c}
            opacity="0.18"
            className="lm-bulb-glow"
            style={{ animationDelay: `${point.d}s` }}
          />
          <circle
            cx={point.x}
            cy={point.y}
            r={bulb}
            fill={point.c}
            className="lm-bulb"
            style={{ animationDelay: `${point.d}s` }}
          />
        </g>
      ))}
    </g>
  );
}
