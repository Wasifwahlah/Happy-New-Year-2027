import { CrescentStar, Firework, Glow, LightString, Sparkle4, Stars } from "./SceneKit";

const MINARETS = [
  { x: 352, top: 208, w: 8, back: true },
  { x: 548, top: 208, w: 8, back: true },
  { x: 284, top: 172, w: 11, back: false },
  { x: 616, top: 172, w: 11, back: false },
];

export default function IslamabadScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Faisal Mosque glowing white beneath the Margalla Hills with fireworks over Islamabad"
    >
      <defs>
        <linearGradient id="is-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020B12" />
          <stop offset="40%" stopColor="#071E2E" />
          <stop offset="74%" stopColor="#0E3A3C" />
          <stop offset="100%" stopColor="#0B2A26" />
        </linearGradient>
        <linearGradient id="is-minaret" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#DDEBF2" />
          <stop offset="100%" stopColor="#8FAEBD" />
        </linearGradient>
        <linearGradient id="is-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D4E5ED" />
        </linearGradient>
        <linearGradient id="is-plinth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9F3F8" />
          <stop offset="100%" stopColor="#8FAEBD" />
        </linearGradient>
        <linearGradient id="is-portal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="55%" stopColor="#C9954B" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0A222E" />
        </linearGradient>
        <linearGradient id="is-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123A31" />
          <stop offset="100%" stopColor="#0A201B" />
        </linearGradient>
        <Glow id="is-gold" color="#D8B56A" opacity="0.56" />
        <Glow id="is-blue" color="#9AD8FF" opacity="0.5" />
        <Glow id="is-green" color="#A9C0D5" opacity="0.46" />
        <Glow id="is-white" color="#EAF6FF" opacity="0.6" />
      </defs>

      <rect width="900" height="560" fill="url(#is-sky)" />

      <ellipse className="lm-aurora" cx="230" cy="170" rx="360" ry="140" fill="url(#is-blue)" />
      <ellipse
        className="lm-aurora lm-aurora-2"
        cx="690"
        cy="200"
        rx="320" ry="130"
        fill="url(#is-green)"
        opacity="0.55"
      />

      <Stars seed={303} count={96} maxY={320} />

      {/* Crescent */}
      <circle cx="764" cy="84" r="52" fill="url(#is-gold)" opacity="0.55" />
      <CrescentStar x={746} y={58} size={52} color="#FFF2CC" rotate={-14} />

      {/* Fireworks */}
      <Firework x={186} y={118} r={74} rays={22} color="#EAF6FF" color2="#D8B56A" delay={0} seed={71} />
      <Firework x={704} y={150} r={60} rays={18} color="#A9C0D5" color2="#FFFFFF" delay={1.2} seed={83} />
      <Firework
        x={470}
        y={78}
        r={44}
        rays={16}
        color="#D8B56A"
        color2="#F5E8C2"
        delay={2.1}
        duration={4.9}
        seed={97}
      />

      {/* Margalla Hills — back layer */}
      <path
        d="M0 356 L92 320 L182 338 L292 294 L382 322 L486 304 L604 332 L706 286 L802 320 L900 298 L900 560 L0 560 Z"
        fill="url(#is-hill-back)"
        opacity="0.92"
      />
      <path
        d="M0 356 L92 320 L182 338 L292 294 L382 322 L486 304 L604 332 L706 286 L802 320 L900 298"
        fill="none"
        stroke="#2C6A58"
        strokeWidth="1.4"
        opacity="0.45"
      />
      {/* Ridge texture */}
      <g stroke="#081A16" strokeWidth="1.2" opacity="0.5" fill="none">
        <path d="M292 294 L268 356" />
        <path d="M706 286 L734 352" />
        <path d="M486 304 L500 366" />
        <path d="M92 320 L76 366" />
      </g>

      {/* Margalla Hills — middle layer */}
      <path
        d="M0 388 L116 360 L246 376 L366 344 L468 368 L610 350 L762 378 L900 356 L900 560 L0 560 Z"
        fill="#091D19"
      />

      {/* Ground + plaza */}
      <path d="M0 432 Q210 412 450 430 T900 424 L900 560 L0 560 Z" fill="#06120F" />

      {/* Light strings between minarets */}
      <LightString x1={284} y1={230} x2={352} y2={226} sag={20} count={5} delay={0.2} bulb={2.6} />
      <LightString x1={548} y1={226} x2={616} y2={230} sag={20} count={5} delay={0.5} bulb={2.6} />
      <LightString x1={284} y1={300} x2={450} y2={276} sag={40} count={9} delay={0.3} bulb={2.8} />
      <LightString x1={450} y1={276} x2={616} y2={300} sag={40} count={9} delay={0.65} bulb={2.8} />

      {/* Faisal Mosque */}
      <g>
        <ellipse cx="450" cy="352" rx="250" ry="170" fill="url(#is-white)" opacity="0.42" />

        {/* Back minarets */}
        {MINARETS.filter((m) => m.back).map((m) => (
          <g key={m.x} opacity="0.78">
            <rect x={m.x - m.w / 2} y={m.top + 16} width={m.w} height={436 - m.top - 16} fill="url(#is-minaret)" />
            <rect x={m.x - m.w / 2 - 3} y={m.top + 44} width={m.w + 6} height="3.5" rx="1.6" fill="#EAF3F8" />
            <path d={`M${m.x - m.w / 2 - 2} ${m.top + 16} Q${m.x} ${m.top - 4} ${m.x + m.w / 2 + 2} ${m.top + 16} Z`} fill="#DCEAF2" />
          </g>
        ))}

        {/* Plinth */}
        <rect x="248" y="424" width="404" height="22" rx="4" fill="url(#is-plinth)" />
        <rect x="236" y="444" width="428" height="8" rx="4" fill="#B9D1DC" opacity="0.85" />

        {/* Tent-style folded roof */}
        <path d="M450 238 L610 424 L290 424 Z" fill="url(#is-roof)" />
        <path d="M450 238 L290 424 L256 440 L336 440 Z" fill="#B6CFDC" />
        <path d="M450 238 L610 424 L644 440 L564 440 Z" fill="#96B5C6" />
        {/* Folds */}
        <g fill="none" strokeLinecap="round">
          <path d="M450 238 L450 424" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.7" />
          <path d="M450 238 L372 424" stroke="#B8D2DF" strokeWidth="1.6" opacity="0.75" />
          <path d="M450 238 L528 424" stroke="#B8D2DF" strokeWidth="1.6" opacity="0.75" />
          <path d="M450 238 L320 436" stroke="#8FADBE" strokeWidth="1.4" opacity="0.5" />
          <path d="M450 238 L580 436" stroke="#8FADBE" strokeWidth="1.4" opacity="0.5" />
          <path d="M450 238 L610 424 L644 440" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.5" />
          <path d="M450 238 L290 424 L256 440" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.62" />
        </g>
        {/* Finial */}
        <line x1="450" y1="238" x2="450" y2="216" stroke="#D8B56A" strokeWidth="2.4" strokeLinecap="round" />
        <CrescentStar x={432} y={190} size={26} color="#D8B56A" rotate={-16} glow />

        {/* Entrance arches */}
        <path d="M408 444 L408 388 Q450 336 492 388 L492 444 Z" fill="url(#is-portal)" />
        <path
          d="M408 444 L408 388 Q450 336 492 388 L492 444 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          opacity="0.75"
        />
        <line x1="450" y1="360" x2="450" y2="444" stroke="#7A5220" strokeWidth="1.6" opacity="0.5" />
        <path d="M346 444 L346 412 Q360 390 374 412 L374 444 Z" fill="#16323E" />
        <path d="M346 438 L346 414 Q360 396 374 414 L374 438 Z" fill="#FFD27A" opacity="0.5" />
        <path d="M526 444 L526 412 Q540 390 554 412 L554 444 Z" fill="#16323E" />
        <path d="M526 438 L526 414 Q540 396 554 414 L554 438 Z" fill="#FFD27A" opacity="0.5" />
        {/* Small slit windows */}
        <rect x="306" y="416" width="5" height="16" rx="2.5" fill="#F1DFAD" opacity="0.6" />
        <rect x="589" y="416" width="5" height="16" rx="2.5" fill="#F1DFAD" opacity="0.6" />

        {/* Front minarets */}
        {MINARETS.filter((m) => !m.back).map((m) => (
          <g key={m.x}>
            <rect x={m.x - m.w / 2} y={m.top + 18} width={m.w} height={452 - m.top - 18} fill="url(#is-minaret)" />
            <rect x={m.x - m.w / 2 - 4} y={m.top + 48} width={m.w + 8} height="4" rx="2" fill="#FFFFFF" />
            <rect x={m.x - m.w / 2 - 3} y={m.top + 96} width={m.w + 6} height="3.5" rx="1.6" fill="#E1EEF4" />
            <rect x={m.x - m.w / 2} y={m.top + 18} width={m.w} height="7" rx="2" fill="#EAF3F8" />
            <path
              d={`M${m.x - m.w / 2 - 2.5} ${m.top + 18} Q${m.x} ${m.top - 8} ${m.x + m.w / 2 + 2.5} ${m.top + 18} Z`}
              fill="#FFFFFF"
            />
            <line x1={m.x} y1={m.top - 8} x2={m.x} y2={m.top - 22} stroke="#D8B56A" strokeWidth="2" strokeLinecap="round" />
            <circle cx={m.x} cy={m.top - 24} r="2.8" fill="#D8B56A" />
            {/* uplight on minaret */}
            <rect x={m.x - m.w / 2} y="400" width={m.w} height="52" fill="url(#is-white)" opacity="0.35" />
          </g>
        ))}
      </g>

      {/* Reflecting pool / courtyard lights */}
      <g>
        <ellipse cx="450" cy="500" rx="170" ry="22" fill="#9AD8FF" opacity="0.08" />
        <ellipse cx="450" cy="496" rx="100" ry="9" fill="#EAF6FF" opacity="0.16" />
        <ellipse cx="450" cy="512" rx="64" ry="6" fill="#D8B56A" opacity="0.13" />
        {[250, 300, 350, 400, 450, 500, 550, 600, 650].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="470" r="9" fill="url(#is-gold)" opacity="0.7" />
            <circle cx={x} cy="470" r="2" fill="#F1DFAD" />
          </g>
        ))}
      </g>

      {/* Foreground trees */}
      <g fill="#04120F">
        <ellipse cx="56" cy="512" rx="58" ry="42" />
        <ellipse cx="120" cy="530" rx="40" ry="28" />
        <ellipse cx="852" cy="508" rx="56" ry="44" />
        <ellipse cx="782" cy="530" rx="38" ry="26" />
        <rect x="54" y="530" width="6" height="34" />
        <rect x="850" y="530" width="6" height="34" />
      </g>

      <Sparkle4 x={92} y={182} size={9} delay={0.4} />
      <Sparkle4 x={600} y={104} size={8} delay={1.5} />
      <Sparkle4 x={822} y={224} size={10} delay={2.3} />
    </svg>
  );
}
