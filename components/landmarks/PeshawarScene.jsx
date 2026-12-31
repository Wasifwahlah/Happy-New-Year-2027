import { CrescentStar, Firework, Glow, LightString, Sparkle4, Stars } from "./SceneKit";

const MERLONS = Array.from({ length: 17 }, (_, i) => 228 + i * 26.5);
const DIAMONDS = Array.from({ length: 12 }, (_, i) => 270 + i * 32);

export default function PeshawarScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Bab-e-Khyber gate in Peshawar lit with golden lights and New Year fireworks over the Khyber hills"
    >
      <defs>
        <linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05100B" />
          <stop offset="36%" stopColor="#12200F" />
          <stop offset="68%" stopColor="#33270F" />
          <stop offset="100%" stopColor="#4A3316" />
        </linearGradient>
        <linearGradient id="ps-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E4519" />
          <stop offset="34%" stopColor="#A96C32" />
          <stop offset="72%" stopColor="#C98A45" />
          <stop offset="100%" stopColor="#8A5624" />
        </linearGradient>
        <linearGradient id="ps-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7E501E" />
          <stop offset="45%" stopColor="#C58544" />
          <stop offset="100%" stopColor="#7A4A1E" />
        </linearGradient>
        <linearGradient id="ps-portal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFE08A" />
          <stop offset="42%" stopColor="#F0A84A" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#123B26" />
        </linearGradient>
        <linearGradient id="ps-plaza" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B1B0C" />
          <stop offset="100%" stopColor="#0A0603" />
        </linearGradient>
        <Glow id="ps-gold" color="#D8B56A" opacity="0.62" />
        <Glow id="ps-green" color="#A9C0D5" opacity="0.48" />
        <Glow id="ps-warm" color="#FFCB7A" opacity="0.7" />
      </defs>

      <rect width="900" height="560" fill="url(#ps-sky)" />

      <ellipse className="lm-aurora" cx="240" cy="200" rx="360" ry="140" fill="url(#ps-green)" opacity="0.75" />
      <ellipse
        className="lm-aurora lm-aurora-2"
        cx="680"
        cy="190"
        rx="320"
        ry="130"
        fill="url(#ps-gold)"
        opacity="0.7"
      />

      <Stars seed={505} count={84} maxY={290} />

      {/* Crescent */}
      <circle cx="772" cy="82" r="50" fill="url(#ps-gold)" opacity="0.55" />
      <CrescentStar x={754} y={56} size={50} color="#FFEDB8" rotate={-14} />

      {/* Fireworks */}
      <Firework x={166} y={114} r={78} rays={22} color="#D8B56A" color2="#FFF6D5" delay={0} seed={131} />
      <Firework x={694} y={130} r={60} rays={18} color="#A9C0D5" color2="#FFFFFF" delay={1.2} seed={149} />
      <Firework
        x={450}
        y={68}
        r={44}
        rays={16}
        color="#F5E8C2"
        color2="#FFFFFF"
        delay={2}
        duration={4.9}
        seed={157}
      />

      {/* Khyber hills — back */}
      <path
        d="M0 342 L110 302 L220 328 L340 292 L470 330 L600 302 L720 332 L830 308 L900 328 L900 560 L0 560 Z"
        fill="#1B2213"
      />

      {/* Bala Hisar fort silhouette on the ridge */}
      <g fill="#0C1209">
        <rect x="640" y="278" width="118" height="28" />
        <rect x="634" y="296" width="16" height="34" rx="3" />
        <rect x="748" y="296" width="16" height="34" rx="3" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={642 + i * 14} y="273" width="8" height="6" />
        ))}
        <line x1="690" y1="273" x2="690" y2="254" stroke="#0C1209" strokeWidth="1.6" />
        <path d="M690 254 L706 258 L690 263 Z" fill="#1E5A38" />
      </g>

      {/* Khyber hills — front */}
      <path
        d="M0 384 L140 354 L280 378 L420 354 L560 374 L700 348 L820 374 L900 354 L900 560 L0 560 Z"
        fill="#10170B"
      />

      {/* Gate glow */}
      <ellipse cx="450" cy="376" rx="310" ry="170" fill="url(#ps-warm)" opacity="0.42" />

      {/* Bab-e-Khyber */}
      <g>
        {/* Steps */}
        <rect x="196" y="474" width="508" height="12" fill="#2E1D0C" />
        <rect x="176" y="486" width="548" height="14" fill="#1F1308" />
        <rect x="156" y="500" width="588" height="10" fill="#140C05" />

        {/* Main wall */}
        <rect x="226" y="336" width="448" height="138" fill="url(#ps-wall)" />
        {/* Panel seams */}
        <g stroke="#5A3815" strokeWidth="1.2" opacity="0.4">
          <line x1="264" y1="336" x2="264" y2="474" />
          <line x1="356" y1="336" x2="356" y2="474" />
          <line x1="544" y1="336" x2="544" y2="474" />
          <line x1="636" y1="336" x2="636" y2="474" />
        </g>

        {/* Parapet + merlons */}
        <rect x="222" y="329" width="456" height="8" fill="#D9A257" />
        {MERLONS.map((x) => (
          <rect key={x} x={x} y="315" width="16" height="14" rx="1.5" fill="#B87B3D" />
        ))}
        <rect x="222" y="328" width="456" height="2" fill="#F3C886" opacity="0.7" />

        {/* Decorative band */}
        <rect x="252" y="356" width="396" height="10" fill="#D8B56A" opacity="0.2" />
        {DIAMONDS.map((x) => (
          <path
            key={x}
            d={`M${x} 356 L${x + 5} 361 L${x} 366 L${x - 5} 361 Z`}
            fill="#F1DFAD"
            opacity="0.65"
          />
        ))}

        {/* Corner towers */}
        {[
          { x: 194 },
          { x: 646 },
        ].map(({ x }, i) => (
          <g key={x}>
            <rect x={x} y="294" width="60" height="198" fill="url(#ps-tower)" />
            <rect x={x - 4} y="288" width="68" height="8" fill="#D9A257" />
            {[0, 1, 2, 3].map((m) => (
              <rect key={m} x={x - 2 + m * 16} y="276" width="11" height="12" rx="1.5" fill="#C58B4B" />
            ))}
            <rect x={x + 8} y="218" width="44" height="8" rx="2" fill="#D9A257" />
            <path d={`M${x + 12} 218 Q${x + 30} 178 ${x + 48} 218 Z`} fill="#E3B36C" />
            <path d={`M${x + 30} 196 Q${x + 20} 180 ${x + 12} 218 L${x + 30} 218 Z`} fill="#B9823F" opacity="0.7" />
            <line x1={x + 30} y1="196" x2={x + 30} y2="176" stroke="#D8B56A" strokeWidth="2" strokeLinecap="round" />
            <circle cx={x + 30} cy="174" r="3" fill="#D8B56A" />
            {/* windows */}
            <rect x={x + 24} y="312" width="8" height="22" rx="4" fill="#F1DFAD" opacity="0.8" />
            <rect x={x + 24} y="368" width="8" height="22" rx="4" fill="#F1DFAD" opacity="0.65" />
            <rect x={x + 24} y="424" width="8" height="22" rx="4" fill="#F1DFAD" opacity="0.55" />
            <circle cx={x + 28} cy="346" r="16" fill="url(#ps-gold)" opacity="0.55" />
            {i === 0 && <rect x={x - 3} y="480" width="66" height="12" fill="#D9A257" opacity="0.35" />}
          </g>
        ))}

        {/* Central arch */}
        <path d="M376 474 L376 392 Q450 304 524 392 L524 474 Z" fill="#5A3714" />
        <path
          d="M376 474 L376 392 Q450 304 524 392 L524 474 Z"
          fill="none"
          stroke="#F3C886"
          strokeWidth="3"
          opacity="0.85"
        />
        <path d="M394 474 L394 400 Q450 328 506 400 L506 474 Z" fill="url(#ps-portal)" />
        <ellipse cx="450" cy="464" rx="48" ry="22" fill="#FFE08A" opacity="0.5" />
        {/* arches inside the portal */}
        <path d="M414 474 L414 432 Q430 414 446 432 L446 474 Z" fill="#3A2410" opacity="0.6" />
        <path d="M456 474 L456 432 Q472 414 488 432 L488 474 Z" fill="#3A2410" opacity="0.6" />
        <line x1="450" y1="316" x2="450" y2="350" stroke="#D8B56A" strokeWidth="1.8" opacity="0.8" />
        <circle cx="450" cy="356" r="4" fill="#F5E8C2" />

        {/* Side arches */}
        {[
          { x: 288 },
          { x: 554 },
        ].map(({ x }) => (
          <g key={x}>
            <path d={`M${x} 474 L${x} 420 Q${x + 28} 380 ${x + 56} 420 L${x + 56} 474 Z`} fill="#4A2D11" />
            <path
              d={`M${x} 474 L${x} 420 Q${x + 28} 380 ${x + 56} 420 L${x + 56} 474 Z`}
              fill="none"
              stroke="#F3C886"
              strokeWidth="2"
              opacity="0.7"
            />
            <path d={`M${x + 10} 474 L${x + 10} 426 Q${x + 28} 398 ${x + 46} 426 L${x + 46} 474 Z`} fill="#2A180A" />
            <path d={`M${x + 10} 466 L${x + 10} 436 Q${x + 28} 414 ${x + 46} 436 L${x + 46} 466 Z`} fill="#FFCB7A" opacity="0.38" />
          </g>
        ))}

        {/* Slit windows */}
        <rect x="264" y="388" width="7" height="20" rx="3.5" fill="#F1DFAD" opacity="0.55" />
        <rect x="628" y="388" width="7" height="20" rx="3.5" fill="#F1DFAD" opacity="0.55" />
      </g>

      {/* Light strings */}
      <LightString x1={224} y1={272} x2={676} y2={272} sag={50} count={21} delay={0.2} colors={["#D8B56A", "#A9C0D5", "#F5E8C2"]} />
      <LightString x1={254} y1={342} x2={646} y2={342} sag={30} count={17} delay={0.55} bulb={2.8} colors={["#A9C0D5", "#D8B56A", "#FFFFFF"]} />

      {/* Plaza */}
      <path d="M0 560 L250 500 L650 500 L900 560 Z" fill="url(#ps-plaza)" />
      <ellipse cx="450" cy="532" rx="112" ry="12" fill="#FFD27A" opacity="0.22" />
      <ellipse cx="450" cy="548" rx="64" ry="6" fill="#F1DFAD" opacity="0.16" />
      <ellipse cx="316" cy="528" rx="36" ry="5" fill="#FFD27A" opacity="0.14" />
      <ellipse cx="584" cy="528" rx="36" ry="5" fill="#FFD27A" opacity="0.14" />

      {/* Lamp posts */}
      {[296, 604].map((x, i) => (
        <g key={x}>
          <rect x={x - 1.8} y="470" width="3.6" height="62" fill="#140C05" />
          <path d={`M${x - 12} 474 L${x + 12} 474`} stroke="#140C05" strokeWidth="3" strokeLinecap="round" />
          <circle cx={x} cy="474" r="22" fill="url(#ps-gold)" opacity="0.85" />
          <circle cx={x} cy="474" r="4" fill="#FFF3C4" />
          <circle cx={x} cy="474" r="7" fill="none" stroke="#D8B56A" strokeWidth="1.4" opacity="0.7" />
          {i === 0 ? null : null}
        </g>
      ))}

      {/* Foreground trees */}
      <g fill="#0A0F07">
        <ellipse cx="42" cy="510" rx="56" ry="42" />
        <ellipse cx="100" cy="532" rx="38" ry="26" />
        <ellipse cx="858" cy="506" rx="58" ry="44" />
        <ellipse cx="792" cy="532" rx="36" ry="24" />
        <rect x="40" y="532" width="6" height="30" />
        <rect x="856" y="532" width="6" height="30" />
      </g>

      <Sparkle4 x={94} y={188} size={9} delay={0.4} />
      <Sparkle4 x={598} y={104} size={8} delay={1.5} />
      <Sparkle4 x={828} y={226} size={10} delay={2.3} />
    </svg>
  );
}
