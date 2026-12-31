import { CrescentStar, Firework, Glow, Sparkle4, Stars } from "./SceneKit";

const VALLEY_LIGHTS = [
  [318, 468],
  [332, 474],
  [348, 464],
  [366, 472],
  [382, 466],
  [402, 478],
  [420, 470],
  [452, 476],
  [486, 468],
  [512, 482],
  [540, 472],
  [566, 478],
  [598, 468],
  [622, 476],
  [650, 470],
  [676, 482],
  [704, 472],
  [728, 478],
  [758, 470],
  [784, 484],
  [812, 474],
  [838, 480],
  [862, 470],
];

const PINES = [
  [40, 486, 54, 96],
  [92, 506, 40, 70],
  [142, 522, 30, 52],
  [820, 500, 44, 80],
  [866, 486, 52, 98],
  [778, 520, 28, 48],
];

export default function HunzaScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Snow-capped peaks of Hunza and Skardu, Baltit Fort and a starlit aurora sky welcoming 2027"
    >
      <defs>
        <linearGradient id="hz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020812" />
          <stop offset="42%" stopColor="#081C38" />
          <stop offset="74%" stopColor="#133A5A" />
          <stop offset="100%" stopColor="#1B4A64" />
        </linearGradient>
        <linearGradient id="hz-aurora" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A9C0D5" stopOpacity="0" />
          <stop offset="45%" stopColor="#A9C0D5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7AD8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hz-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4F0FA" />
          <stop offset="100%" stopColor="#6E8DAD" />
        </linearGradient>
        <linearGradient id="hz-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#D4E6F6" />
          <stop offset="100%" stopColor="#95B4D0" />
        </linearGradient>
        <linearGradient id="hz-shadow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4E7196" />
          <stop offset="100%" stopColor="#223E5C" />
        </linearGradient>
        <linearGradient id="hz-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123B58" />
          <stop offset="50%" stopColor="#0A263E" />
          <stop offset="100%" stopColor="#04101E" />
        </linearGradient>
        <linearGradient id="hz-fort" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9B681" />
          <stop offset="55%" stopColor="#9B7A4C" />
          <stop offset="100%" stopColor="#513B22" />
        </linearGradient>
        <linearGradient id="hz-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4E6F6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#D4E6F6" stopOpacity="0" />
        </linearGradient>
        <Glow id="hz-gold" color="#D8B56A" opacity="0.58" />
        <Glow id="hz-green" color="#A9C0D5" opacity="0.48" />
        <Glow id="hz-warm" color="#FFCB7A" opacity="0.66" />
        <Glow id="hz-blue" color="#9AD8FF" opacity="0.5" />
      </defs>

      <rect width="900" height="560" fill="url(#hz-sky)" />

      {/* Aurora ribbons */}
      <path
        className="lm-aurora"
        d="M-40 220 C 160 120, 330 240, 520 150 C 680 76, 800 170, 940 110 L940 250 C 800 300, 680 210, 520 286 C 330 372, 160 262, -40 350 Z"
        fill="url(#hz-aurora)"
        opacity="0.6"
      />
      <path
        className="lm-aurora lm-aurora-2"
        d="M-40 130 C 200 60, 360 150, 560 84 C 720 30, 820 100, 940 60 L940 150 C 820 190, 720 120, 560 174 C 360 240, 200 150, -40 214 Z"
        fill="url(#hz-aurora)"
        opacity="0.35"
      />

      <Stars seed={404} count={130} maxY={330} />

      {/* Crescent */}
      <circle cx="132" cy="84" r="50" fill="url(#hz-blue)" opacity="0.6" />
      <CrescentStar x={114} y={58} size={50} color="#F2F9FF" rotate={-16} />

      {/* Fireworks */}
      <Firework x={716} y={112} r={66} rays={20} color="#D8B56A" color2="#FFF6D5" delay={0} seed={103} />
      <Firework x={256} y={92} r={50} rays={16} color="#A9C0D5" color2="#D9FFE9" delay={1.2} seed={113} />
      <Firework
        x={520}
        y={148}
        r={36}
        rays={14}
        color="#FFFFFF"
        color2="#9AD8FF"
        delay={2.2}
        duration={5}
        seed={127}
      />

      {/* Far snow range */}
      <path
        d="M0 332 L78 284 L148 302 L228 250 L300 288 L380 258 L452 300 L540 242 L640 292 L740 252 L820 290 L900 262 L900 470 L0 470 Z"
        fill="url(#hz-far)"
        opacity="0.72"
      />
      {/* Snow highlights on far range */}
      <g fill="#FFFFFF" opacity="0.55">
        <path d="M228 250 L252 274 L232 270 L216 280 L204 268 Z" />
        <path d="M540 242 L570 270 L544 264 L526 276 L512 260 Z" />
        <path d="M740 252 L766 278 L744 272 L726 282 L714 266 Z" />
        <path d="M78 284 L98 300 L82 296 L68 302 L58 294 Z" />
      </g>

      {/* Secondary peak (left) */}
      <path d="M310 250 L430 470 L206 470 Z" fill="url(#hz-light)" opacity="0.86" />
      <path d="M310 250 L430 470 L336 470 Z" fill="url(#hz-shadow)" opacity="0.86" />
      <path
        d="M310 250 L292 302 L308 290 L318 318 L334 292 L350 310 L372 270 Z"
        fill="#FFFFFF"
        opacity="0.7"
      />

      {/* Main peak — Rakaposhi-like giant */}
      <g>
        <ellipse cx="520" cy="300" rx="200" ry="170" fill="url(#hz-blue)" opacity="0.35" />
        <path d="M520 150 L704 486 L520 486 Z" fill="url(#hz-shadow)" />
        <path d="M520 150 L356 486 L520 486 Z" fill="url(#hz-light)" />
        {/* Snow cap */}
        <path
          d="M520 150 L474 246 L498 230 L508 268 L524 232 L544 256 L558 224 L584 256 Z"
          fill="#FFFFFF"
          opacity="0.82"
        />
        {/* Ridge light lines */}
        <g fill="none" strokeLinecap="round">
          <path d="M520 150 L520 486" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.45" />
          <path d="M520 236 L438 420" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.3" />
          <path d="M520 236 L586 392" stroke="#BBD5EA" strokeWidth="1.2" opacity="0.35" />
          <path d="M474 246 L400 442" stroke="#89A9C6" strokeWidth="1.4" opacity="0.4" />
        </g>
      </g>

      {/* Valley hill + lake */}
      <path d="M0 452 Q190 424 380 446 T900 438 L900 560 L0 560 Z" fill="#06182A" />
      <rect x="0" y="484" width="900" height="76" fill="url(#hz-lake)" />
      <line x1="0" y1="484" x2="900" y2="484" stroke="#BCE3FF" strokeWidth="1" opacity="0.22" />

      {/* Lake reflections */}
      <g>
        <rect x="440" y="486" width="160" height="66" fill="url(#hz-reflect)" opacity="0.6" />
        <ellipse cx="520" cy="500" rx="88" ry="5" fill="#D4E6F6" opacity="0.2" />
        <ellipse cx="520" cy="518" rx="58" ry="4" fill="#D4E6F6" opacity="0.14" />
        <ellipse cx="716" cy="498" rx="54" ry="5" fill="#D8B56A" opacity="0.2" />
        <ellipse cx="256" cy="502" rx="40" ry="4" fill="#A9C0D5" opacity="0.18" />
        <ellipse cx="190" cy="500" rx="70" ry="5" fill="#FFCB7A" opacity="0.16" />
      </g>
      <g fill="none" stroke="#BCE3FF" strokeLinecap="round" opacity="0.24">
        <path d="M70 512 Q130 505 190 512 T310 512" strokeWidth="1.3" />
        <path d="M620 506 Q680 499 740 506 T860 506" strokeWidth="1.3" />
        <path d="M300 536 Q370 528 440 536 T580 536" strokeWidth="1.6" />
        <path d="M640 542 Q700 534 760 542 T880 542" strokeWidth="1.5" />
      </g>

      {/* Valley village lights */}
      <g>
        {VALLEY_LIGHTS.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="url(#hz-warm)" opacity="0.7" />
            <circle
              className="lm-bulb"
              cx={cx}
              cy={cy}
              r="1.7"
              fill={i % 3 === 0 ? "#F1DFAD" : "#FFD27A"}
              style={{ animationDelay: `${(i % 7) * 0.3}s` }}
            />
          </g>
        ))}
      </g>

      {/* Baltit Fort on the left hill */}
      <g>
        <path
          d="M20 474 Q104 384 232 394 Q322 402 382 456 L382 500 L0 500 L0 474 Z"
          fill="#0A1E2F"
        />
        <ellipse cx="182" cy="370" rx="120" ry="72" fill="url(#hz-warm)" opacity="0.5" />

        {/* Lower stone terraces */}
        <path d="M84 394 L266 390 L276 412 L78 414 Z" fill="#5A4426" />
        <rect x="98" y="358" width="40" height="38" fill="#8A6D45" />
        <rect x="136" y="336" width="76" height="58" fill="url(#hz-fort)" />
        <rect x="208" y="350" width="52" height="44" fill="#9C7C50" />
        <rect x="252" y="368" width="24" height="26" fill="#70573A" />

        {/* Crenellations & roof ledge */}
        <g fill="#D9B681">
          {[98, 108, 118, 128].map((x) => (
            <rect key={x} x={x} y="353" width="6" height="6" />
          ))}
          {[138, 150, 162, 174, 186, 198].map((x) => (
            <rect key={x} x={x} y="331" width="7" height="7" />
          ))}
          {[210, 222, 234, 246].map((x) => (
            <rect key={x} x={x} y="345" width="6" height="6" />
          ))}
        </g>
        {/* Wooden balconies */}
        <rect x="132" y="358" width="84" height="7" fill="#3E2A17" />
        <rect x="204" y="368" width="58" height="6" fill="#3E2A17" />
        <rect x="94" y="372" width="46" height="5" fill="#3E2A17" />
        <g stroke="#3E2A17" strokeWidth="1.6">
          <line x1="140" y1="365" x2="140" y2="372" />
          <line x1="154" y1="365" x2="154" y2="372" />
          <line x1="168" y1="365" x2="168" y2="372" />
          <line x1="182" y1="365" x2="182" y2="372" />
          <line x1="196" y1="365" x2="196" y2="372" />
          <line x1="212" y1="374" x2="212" y2="379" />
          <line x1="226" y1="374" x2="226" y2="379" />
          <line x1="240" y1="374" x2="240" y2="379" />
          <line x1="254" y1="374" x2="254" y2="379" />
        </g>
        {/* Glowing windows */}
        <g fill="#FFD27A">
          <rect x="146" y="342" width="7" height="10" rx="1.5" />
          <rect x="162" y="342" width="7" height="10" rx="1.5" />
          <rect x="178" y="342" width="7" height="10" rx="1.5" />
          <rect x="194" y="342" width="7" height="10" rx="1.5" />
          <rect x="150" y="374" width="8" height="11" rx="1.5" />
          <rect x="170" y="374" width="8" height="11" rx="1.5" />
          <rect x="190" y="374" width="8" height="11" rx="1.5" />
          <rect x="108" y="374" width="6" height="9" rx="1.5" />
          <rect x="122" y="374" width="6" height="9" rx="1.5" />
          <rect x="220" y="380" width="7" height="9" rx="1.5" />
          <rect x="236" y="380" width="7" height="9" rx="1.5" />
        </g>
        <g fill="url(#hz-gold)" opacity="0.6">
          <circle cx="150" cy="347" r="12" />
          <circle cx="174" cy="380" r="12" />
          <circle cx="224" cy="384" r="10" />
        </g>
        {/* Flag */}
        <line x1="174" y1="332" x2="174" y2="312" stroke="#D8B56A" strokeWidth="1.6" />
        <path d="M174 312 L190 316 L174 322 Z" fill="#A9C0D5" />
      </g>

      {/* Poplar trees beside the fort */}
      <g fill="#061826">
        <path d="M282 446 L290 386 L298 446 Z" />
        <path d="M300 448 L306 400 L312 448 Z" />
        <path d="M318 448 L324 408 L330 448 Z" />
      </g>

      {/* Foreground pines */}
      <g fill="#03101C">
        {PINES.map(([cx, base, w, h], i) => (
          <g key={i}>
            <path
              d={`M${cx} ${base - h} L${cx + w * 0.42} ${base - h * 0.52} L${cx + w * 0.24} ${base - h * 0.52} L${cx + w * 0.62} ${base - h * 0.2} L${cx + w * 0.36} ${base - h * 0.2} L${cx + w * 0.7} ${base} L${cx - w * 0.7} ${base} L${cx - w * 0.36} ${base - h * 0.2} L${cx - w * 0.62} ${base - h * 0.2} L${cx - w * 0.24} ${base - h * 0.52} L${cx - w * 0.42} ${base - h * 0.52} Z`}
            />
          </g>
        ))}
      </g>

      <Sparkle4 x={86} y={168} size={9} delay={0.3} />
      <Sparkle4 x={388} y={96} size={8} delay={1.4} />
      <Sparkle4 x={634} y={184} size={9} delay={2.2} />
      <Sparkle4 x={838} y={88} size={8} delay={1.8} />
    </svg>
  );
}
