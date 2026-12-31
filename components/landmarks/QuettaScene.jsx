import { CrescentStar, Firework, Glow, Sparkle4, Stars } from "./SceneKit";

const UPPER_WINDOWS = [422, 464, 556, 598];
const LOWER_WINDOWS = [422, 564, 604];
const POSTS = [378, 420, 462, 504, 546, 588, 630];
const BEAMS = [414, 452, 494, 524, 566, 606];

function WarmWindow({ x, y, w, h, glowId }) {
  return (
    <g>
      <circle cx={x + w / 2} cy={y + h / 2} r={w * 0.95} fill={`url(#${glowId})`} opacity="0.65" />
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#FFD27A" />
      <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke="#4A3828" strokeWidth="1.8" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#4A3828" strokeWidth="1.4" />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#4A3828" strokeWidth="1.4" />
    </g>
  );
}

export default function QuettaScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Ziarat Residency glowing warmly among juniper trees with snow-dusted mountains of Balochistan and New Year fireworks"
    >
      <defs>
        <linearGradient id="qt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#030F16" />
          <stop offset="42%" stopColor="#091F31" />
          <stop offset="74%" stopColor="#12303A" />
          <stop offset="100%" stopColor="#163832" />
        </linearGradient>
        <linearGradient id="qt-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAF3FB" />
          <stop offset="55%" stopColor="#B9D0E3" />
          <stop offset="100%" stopColor="#6F8CA8" />
        </linearGradient>
        <linearGradient id="qt-snow-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FA9C0" />
          <stop offset="100%" stopColor="#46627D" />
        </linearGradient>
        <linearGradient id="qt-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1E7D1" />
          <stop offset="55%" stopColor="#D2C1A0" />
          <stop offset="100%" stopColor="#9F8E72" />
        </linearGradient>
        <linearGradient id="qt-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5E6E75" />
          <stop offset="100%" stopColor="#2B373D" />
        </linearGradient>
        <linearGradient id="qt-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A2024" />
          <stop offset="100%" stopColor="#020A0C" />
        </linearGradient>
        <Glow id="qt-gold" color="#D8B56A" opacity="0.6" />
        <Glow id="qt-green" color="#A9C0D5" opacity="0.46" />
        <Glow id="qt-warm" color="#FFC97A" opacity="0.72" />
        <Glow id="qt-window" color="#FFD27A" opacity="0.6" />
      </defs>

      <rect width="900" height="560" fill="url(#qt-sky)" />

      <ellipse className="lm-aurora" cx="270" cy="190" rx="370" ry="140" fill="url(#qt-green)" opacity="0.7" />
      <ellipse
        className="lm-aurora lm-aurora-2"
        cx="680"
        cy="190"
        rx="320"
        ry="130"
        fill="url(#qt-gold)"
        opacity="0.62"
      />

      <Stars seed={606} count={112} maxY={300} />

      {/* Crescent */}
      <circle cx="152" cy="82" r="50" fill="url(#qt-gold)" opacity="0.55" />
      <CrescentStar x={134} y={56} size={50} color="#FFF2D0" rotate={-14} />

      {/* Fireworks */}
      <Firework x={704} y={114} r={70} rays={21} color="#D8B56A" color2="#FFF6D5" delay={0} seed={173} />
      <Firework x={250} y={96} r={52} rays={17} color="#A9C0D5" color2="#FFFFFF" delay={1.15} seed={181} />
      <Firework
        x={468}
        y={74}
        r={38}
        rays={14}
        color="#FFFFFF"
        color2="#F1DFAD"
        delay={2.15}
        duration={5}
        seed={193}
      />

      {/* Snow mountains */}
      <path
        d="M0 326 L96 282 L190 306 L300 262 L410 298 L520 256 L640 296 L750 264 L840 294 L900 276 L900 470 L0 470 Z"
        fill="url(#qt-snow)"
        opacity="0.86"
      />
      <g fill="#FFFFFF" opacity="0.6">
        <path d="M300 262 L326 288 L304 282 L286 292 L272 278 Z" />
        <path d="M520 256 L550 286 L524 278 L504 290 L490 272 Z" />
        <path d="M750 264 L776 290 L754 284 L736 294 L722 278 Z" />
        <path d="M96 282 L116 300 L98 296 L84 302 L72 292 Z" />
      </g>
      <path
        d="M0 372 L120 334 L250 360 L390 326 L520 356 L660 330 L790 360 L900 336 L900 470 L0 470 Z"
        fill="url(#qt-snow-near)"
        opacity="0.68"
      />
      <g fill="#FFFFFF" opacity="0.35">
        <path d="M390 326 L412 350 L392 344 L376 354 L364 342 Z" />
        <path d="M660 330 L684 352 L664 346 L648 356 L636 342 Z" />
        <path d="M120 334 L140 350 L122 346 L108 354 L98 344 Z" />
      </g>

      {/* Mid-ground forest hills */}
      <path d="M0 428 Q200 398 400 420 T900 406 L900 560 L0 560 Z" fill="#07181D" />
      {/* tiny distant pines on ridge */}
      <g fill="#0B2428">
        {[60, 92, 128, 168, 700, 742, 786, 826, 862].map((x, i) => (
          <path key={x} d={`M${x} ${410 + (i % 3) * 2} l-8 22 h16 Z`} />
        ))}
      </g>

      {/* Ziarat Residency */}
      <g>
        <ellipse cx="510" cy="382" rx="246" ry="146" fill="url(#qt-warm)" opacity="0.55" />

        {/* Retaining terrace + steps */}
        <rect x="344" y="446" width="336" height="16" rx="2" fill="#2E3B3A" />
        <rect x="360" y="438" width="304" height="10" rx="2" fill="#465451" />
        <rect x="476" y="448" width="68" height="7" fill="#5A6A66" />
        <rect x="488" y="455" width="44" height="7" fill="#4A5A57" />

        {/* Building body */}
        <rect x="372" y="370" width="24" height="68" fill="#D9CCB2" />
        <rect x="628" y="370" width="24" height="68" fill="#BFB094" />
        <rect x="392" y="346" width="240" height="92" fill="url(#qt-wall)" />
        {/* stone base */}
        <rect x="392" y="426" width="240" height="12" fill="#7F7362" opacity="0.65" />

        {/* Main roof */}
        <path d="M372 350 L424 302 L600 302 L652 350 Z" fill="url(#qt-roof)" />
        <path d="M424 302 L600 302" stroke="#9FB0B4" strokeWidth="2" opacity="0.65" />
        <path d="M372 350 L652 350" stroke="#1C262B" strokeWidth="3" />
        <rect x="582" y="284" width="17" height="30" fill="#6B5440" />
        <rect x="579" y="280" width="23" height="6" rx="1.5" fill="#3E3229" />

        {/* Central gable */}
        <path d="M458 348 L510 296 L562 348 Z" fill="#EADFC6" />
        <path d="M458 348 L510 296 L562 348" fill="none" stroke="#4A3828" strokeWidth="3.4" strokeLinejoin="round" />
        <line x1="510" y1="296" x2="510" y2="312" stroke="#4A3828" strokeWidth="2.4" />
        <line x1="484" y1="322" x2="536" y2="322" stroke="#4A3828" strokeWidth="2" />
        <line x1="510" y1="322" x2="510" y2="348" stroke="#4A3828" strokeWidth="2" />
        <circle cx="510" cy="334" r="6.5" fill="#FFD27A" stroke="#4A3828" strokeWidth="2" />
        <circle cx="510" cy="334" r="14" fill="url(#qt-window)" opacity="0.6" />

        {/* Timber framing */}
        <g fill="#4A3828">
          <rect x="392" y="346" width="240" height="5" />
          <rect x="392" y="392" width="240" height="5" />
          <rect x="392" y="432" width="240" height="4" />
          {BEAMS.map((x) => (
            <rect key={x} x={x} y="351" width="4" height="86" />
          ))}
        </g>
        <g stroke="#4A3828" strokeWidth="3" strokeLinecap="round">
          <line x1="418" y1="351" x2="448" y2="390" />
          <line x1="448" y1="351" x2="418" y2="390" />
          <line x1="570" y1="351" x2="600" y2="390" />
          <line x1="600" y1="351" x2="570" y2="390" />
        </g>

        {/* Upper windows */}
        {UPPER_WINDOWS.map((x) => (
          <WarmWindow key={x} x={x} y={360} w={22} h={24} glowId="qt-window" />
        ))}

        {/* Veranda awning, posts and railing */}
        <rect x="366" y="396" width="292" height="9" rx="2" fill="#33332E" />
        <rect x="366" y="396" width="292" height="2" fill="#6F6A5C" opacity="0.7" />
        <line x1="376" y1="420" x2="634" y2="420" stroke="#E6DAC2" strokeWidth="1.6" opacity="0.75" />
        <g fill="#E6DAC2">
          {POSTS.map((x) => (
            <rect key={x} x={x} y="405" width="3.6" height="34" />
          ))}
        </g>
        <g stroke="#E6DAC2" strokeWidth="1" opacity="0.6">
          {Array.from({ length: 16 }, (_, i) => 388 + i * 15.4).map((x) => (
            <line key={x} x1={x} y1="420" x2={x} y2="436" />
          ))}
        </g>

        {/* Door */}
        <path d="M496 438 L496 414 Q510 400 524 414 L524 438 Z" fill="#4A2F1B" />
        <path d="M500 436 L500 416 Q510 406 520 416 L520 436 Z" fill="#FFCB7A" opacity="0.82" />
        <line x1="510" y1="410" x2="510" y2="438" stroke="#4A2F1B" strokeWidth="1.8" />
        <circle cx="510" cy="402" r="15" fill="url(#qt-window)" opacity="0.8" />
        <circle cx="510" cy="402" r="3" fill="#FFF3C4" />

        {/* Lower windows */}
        {LOWER_WINDOWS.map((x) => (
          <WarmWindow key={x} x={x} y={408} w={20} h={24} glowId="qt-window" />
        ))}
      </g>

      {/* Juniper trees */}
      <g>
        {/* left */}
        <path d="M226 462 C 232 430, 222 396, 214 366" fill="none" stroke="#1E2A26" strokeWidth="9" strokeLinecap="round" />
        <path d="M218 396 C 198 386, 186 372, 178 358" fill="none" stroke="#1E2A26" strokeWidth="6" strokeLinecap="round" />
        <path d="M222 420 C 246 408, 262 400, 276 388" fill="none" stroke="#1E2A26" strokeWidth="6" strokeLinecap="round" />
        <g fill="#0C2B28">
          <ellipse cx="180" cy="340" rx="58" ry="30" />
          <ellipse cx="252" cy="372" rx="64" ry="32" />
          <ellipse cx="206" cy="302" rx="56" ry="28" />
          <ellipse cx="272" cy="330" rx="46" ry="24" />
          <ellipse cx="148" cy="378" rx="40" ry="22" />
        </g>
        <g fill="#164038" opacity="0.7">
          <ellipse cx="172" cy="328" rx="34" ry="14" />
          <ellipse cx="242" cy="360" rx="38" ry="14" />
          <ellipse cx="196" cy="292" rx="32" ry="12" />
        </g>

        {/* right */}
        <path d="M756 476 C 752 440, 760 410, 768 384" fill="none" stroke="#1E2A26" strokeWidth="9" strokeLinecap="round" />
        <g fill="#0C2B28">
          <ellipse cx="770" cy="356" rx="62" ry="30" />
          <ellipse cx="706" cy="392" rx="54" ry="28" />
          <ellipse cx="808" cy="402" rx="50" ry="26" />
          <ellipse cx="744" cy="322" rx="46" ry="24" />
        </g>
        <g fill="#164038" opacity="0.7">
          <ellipse cx="760" cy="344" rx="36" ry="14" />
          <ellipse cx="698" cy="382" rx="30" ry="12" />
        </g>
      </g>

      {/* Foreground slope + path */}
      <path d="M0 494 Q220 454 450 470 T900 484 L900 560 L0 560 Z" fill="url(#qt-ground)" />
      <path
        d="M418 560 C 440 534, 468 516, 484 492 L514 492 C 506 518, 492 540, 480 560 Z"
        fill="#3A5052"
        opacity="0.5"
      />
      <path
        d="M426 560 C 446 536, 472 518, 487 494"
        fill="none"
        stroke="#9AB6B4"
        strokeWidth="1.4"
        opacity="0.35"
      />

      {/* Snow patches on the lawn */}
      <g fill="#DCEBF7" opacity="0.09">
        <ellipse cx="130" cy="530" rx="78" ry="12" />
        <ellipse cx="720" cy="540" rx="96" ry="12" />
        <ellipse cx="620" cy="506" rx="46" ry="7" />
        <ellipse cx="300" cy="508" rx="52" ry="7" />
      </g>

      {/* Path lamps */}
      {[
        [452, 528, 13],
        [486, 502, 11],
        [540, 484, 9],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <rect x={cx - 1} y={cy} width="2" height="18" fill="#0A1516" />
          <circle cx={cx} cy={cy} r={r} fill="url(#qt-gold)" opacity="0.85" />
          <circle cx={cx} cy={cy} r="2.6" fill="#FFF3C4" />
        </g>
      ))}

      <Sparkle4 x={100} y={170} size={9} delay={0.4} />
      <Sparkle4 x={386} y={92} size={8} delay={1.5} />
      <Sparkle4 x={624} y={176} size={9} delay={2.3} />
      <Sparkle4 x={842} y={92} size={8} delay={1.9} />
    </svg>
  );
}
