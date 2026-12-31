import { CrescentStar, Firework, Glow, LightString, Sparkle4, Stars } from "./SceneKit";

export default function LahoreScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Minar-e-Pakistan and Badshahi Mosque in Lahore glowing beneath golden and emerald New Year fireworks"
    >
      <defs>
        <linearGradient id="lh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08121F" />
          <stop offset="38%" stopColor="#06301C" />
          <stop offset="72%" stopColor="#0E5231" />
          <stop offset="100%" stopColor="#082418" />
        </linearGradient>
        <linearGradient id="lh-minar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF1C2" />
          <stop offset="30%" stopColor="#F0C766" />
          <stop offset="62%" stopColor="#B9822B" />
          <stop offset="100%" stopColor="#5C3A10" />
        </linearGradient>
        <linearGradient id="lh-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F8E3AE" />
          <stop offset="45%" stopColor="#C8953C" />
          <stop offset="100%" stopColor="#5A3A12" />
        </linearGradient>
        <linearGradient id="lh-dome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF6DE" />
          <stop offset="55%" stopColor="#D9C28F" />
          <stop offset="100%" stopColor="#8E7443" />
        </linearGradient>
        <linearGradient id="lh-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B3A22" />
          <stop offset="100%" stopColor="#03110A" />
        </linearGradient>
        <Glow id="lh-gold" color="#D8B56A" opacity="0.62" />
        <Glow id="lh-green" color="#A9C0D5" opacity="0.5" />
        <Glow id="lh-warm" color="#FFCE7A" opacity="0.7" />
      </defs>

      <rect width="900" height="560" fill="url(#lh-sky)" />

      {/* Aurora washes */}
      <ellipse className="lm-aurora" cx="230" cy="210" rx="360" ry="150" fill="url(#lh-green)" />
      <ellipse
        className="lm-aurora lm-aurora-2"
        cx="690"
        cy="190"
        rx="310"
        ry="140"
        fill="url(#lh-gold)"
        opacity="0.6"
      />

      <Stars seed={101} count={92} maxY={360} />

      {/* Crescent moon */}
      <circle cx="772" cy="86" r="56" fill="url(#lh-gold)" opacity="0.6" />
      <CrescentStar x={752} y={58} size={54} color="#F1DFAD" rotate={-14} />

      {/* Fireworks */}
      <Firework x={166} y={124} r={78} rays={22} color="#D8B56A" color2="#FFF6D5" delay={0} seed={11} />
      <Firework x={706} y={166} r={64} rays={18} color="#A9C0D5" color2="#FFFFFF" delay={1.3} seed={23} />
      <Firework
        x={468}
        y={74}
        r={46}
        rays={16}
        color="#F5E8C2"
        color2="#D8B56A"
        delay={2.1}
        duration={4.9}
        seed={37}
      />

      {/* Distant skyline */}
      <g fill="#041A10" opacity="0.95">
        <rect x="0" y="424" width="900" height="46" />
        <rect x="24" y="396" width="34" height="40" />
        <rect x="70" y="408" width="24" height="28" />
        <rect x="110" y="388" width="28" height="46" />
        <rect x="176" y="404" width="40" height="30" />
        <rect x="246" y="392" width="22" height="42" />
        <rect x="520" y="398" width="30" height="36" />
        <rect x="560" y="406" width="22" height="28" />
        <rect x="860" y="390" width="26" height="44" />
      </g>
      {/* tiny lit windows */}
      <g fill="#FFD27A" opacity="0.55">
        <rect x="34" y="406" width="4" height="5" />
        <rect x="46" y="416" width="4" height="5" />
        <rect x="118" y="398" width="4" height="5" />
        <rect x="128" y="410" width="4" height="5" />
        <rect x="254" y="402" width="4" height="5" />
        <rect x="528" y="406" width="4" height="5" />
        <rect x="868" y="400" width="4" height="5" />
      </g>

      {/* Badshahi Mosque (background right) */}
      <g>
        <rect x="806" y="304" width="9" height="128" fill="#3A2412" />
        <rect x="802" y="300" width="17" height="6" rx="2" fill="#6B4520" />
        <path d="M803 300 Q810 280 817 300 Z" fill="#D9C28F" />
        <rect x="868" y="322" width="8" height="110" fill="#34200F" />
        <path d="M865 322 Q869 304 873 322 Z" fill="#C7B07C" />

        <rect x="598" y="368" width="270" height="64" fill="#2A180B" />
        <rect x="598" y="362" width="270" height="8" fill="#432913" />
        {[618, 662, 706, 750, 794, 834].map((x, i) => (
          <path
            key={x}
            d={`M${x} 432 L${x} 402 Q${x + 14} ${382 - (i === 2 || i === 3 ? 8 : 0)} ${x + 28} 402 L${x + 28} 432 Z`}
            fill="#FFCE7A"
            opacity={i === 2 || i === 3 ? 0.88 : 0.55}
          />
        ))}
        {/* domes */}
        <path d="M650 364 C650 322 684 306 690 298 C698 310 730 324 730 364 Z" fill="url(#lh-dome)" />
        <rect x="688.5" y="278" width="4" height="22" fill="#D8B56A" />
        <path d="M752 364 C752 330 778 318 783 311 C789 319 814 332 814 364 Z" fill="url(#lh-dome)" opacity="0.9" />
        <rect x="781.5" y="294" width="3" height="18" fill="#D8B56A" />
      </g>

      {/* Minar-e-Pakistan (hero) */}
      <g>
        <ellipse cx="420" cy="322" rx="182" ry="204" fill="url(#lh-warm)" opacity="0.62" />

        {/* Terraced base */}
        <path d="M276 474 L564 474 L536 448 L304 448 Z" fill="#3F2A11" />
        <path d="M304 448 L536 448 L520 432 L320 432 Z" fill="#5B3D18" />
        <path d="M320 432 L520 432 L508 418 L332 418 Z" fill="#7A5220" />
        <path d="M276 474 L564 474" stroke="#D8B56A" strokeWidth="1.4" opacity="0.4" />

        {/* Octagonal drum */}
        <path d="M338 418 L358 350 L482 350 L502 418 Z" fill="url(#lh-base)" />
        <path d="M376 418 L376 392 Q389 375 402 392 L402 418 Z" fill="#3A2209" opacity="0.85" />
        <path d="M438 418 L438 392 Q451 375 464 392 L464 418 Z" fill="#3A2209" opacity="0.85" />
        <path d="M408 418 L408 398 Q420 385 432 398 L432 418 Z" fill="#D8B56A" opacity="0.6" />

        {/* Shaft */}
        <path d="M366 350 L381 230 L459 230 L474 350 Z" fill="url(#lh-minar)" />
        <g stroke="#5B3A10" strokeWidth="1" opacity="0.32">
          <line x1="385" y1="348" x2="394" y2="232" />
          <line x1="403" y1="348" x2="407" y2="232" />
          <line x1="437" y1="348" x2="433" y2="232" />
          <line x1="455" y1="348" x2="446" y2="232" />
        </g>
        <rect x="390" y="270" width="60" height="5" rx="2" fill="#3A2209" opacity="0.5" />
        <rect x="394" y="304" width="52" height="4" rx="2" fill="#3A2209" opacity="0.42" />
        <rect x="404" y="252" width="32" height="3" rx="1.5" fill="#FFE7A8" opacity="0.55" />

        {/* Balcony */}
        <rect x="367" y="222" width="106" height="10" rx="4" fill="#FFE7A8" />
        <rect x="373" y="232" width="94" height="8" rx="3" fill="#8A5C1E" />
        <path d="M378 222 L387 204 L453 204 L462 222 Z" fill="#E9C271" />

        {/* Upper lantern */}
        <rect x="390" y="180" width="60" height="24" fill="url(#lh-minar)" />
        <path d="M398 180 L403 154 L437 154 L442 180 Z" fill="#F3D489" />
        <rect x="393" y="174" width="54" height="7" rx="3" fill="#FFE7A8" />

        {/* Dome cap, spire and crescent */}
        <path d="M404 154 C404 132 414 122 420 114 C426 122 436 132 436 154 Z" fill="url(#lh-dome)" />
        <rect x="418.6" y="94" width="2.8" height="24" fill="#D8B56A" />
        <CrescentStar x={398} y={66} size={28} color="#D8B56A" rotate={-18} glow />
      </g>

      {/* Foreground park */}
      <path d="M0 474 Q450 442 900 474 L900 560 L0 560 Z" fill="url(#lh-ground)" />
      <path d="M0 490 Q260 466 520 486 T900 488" fill="none" stroke="#1E6B42" strokeWidth="1.2" opacity="0.5" />

      {/* Lamp posts */}
      {[132, 716].map((x) => (
        <g key={x}>
          <rect x={x - 1.2} y="420" width="2.4" height="58" fill="#0A1F14" />
          <circle cx={x} cy="418" r="18" fill="url(#lh-gold)" opacity="0.8" />
          <circle cx={x} cy="418" r="3.4" fill="#FFF3C4" />
        </g>
      ))}

      {/* Trees */}
      <g fill="#041A10">
        <ellipse cx="58" cy="486" rx="46" ry="34" />
        <ellipse cx="104" cy="500" rx="34" ry="24" />
        <ellipse cx="842" cy="484" rx="48" ry="36" />
        <ellipse cx="792" cy="502" rx="32" ry="22" />
        <rect x="56" y="500" width="5" height="30" />
        <rect x="840" y="500" width="5" height="30" />
      </g>

      {/* Floating bokeh lights */}
      {[
        [208, 506, 2.4, "#D8B56A"],
        [252, 520, 1.6, "#A9C0D5"],
        [320, 498, 1.8, "#F5E8C2"],
        [560, 514, 2.2, "#D8B56A"],
        [614, 500, 1.5, "#FFFFFF"],
        [664, 524, 1.8, "#A9C0D5"],
        [748, 528, 1.4, "#D8B56A"],
      ].map(([cx, cy, r, fill], i) => (
        <circle key={i} className="lm-bulb" cx={cx} cy={cy} r={r} fill={fill} style={{ animationDelay: `${i * 0.35}s` }} />
      ))}

      <Sparkle4 x={96} y={176} size={9} delay={0.3} />
      <Sparkle4 x={596} y={96} size={8} delay={1.4} />
      <Sparkle4 x={826} y={210} size={10} delay={2.2} />

      {/* Festive light strings */}
      <LightString x1={-10} y1={28} x2={330} y2={78} sag={26} count={9} delay={0.2} />
      <LightString x1={590} y1={62} x2={910} y2={26} sag={24} count={9} delay={0.6} />
    </svg>
  );
}
