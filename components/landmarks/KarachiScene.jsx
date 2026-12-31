import { CrescentStar, Firework, Glow, Sparkle4, Stars } from "./SceneKit";

const ARCH_CENTERS = [350, 372, 394, 416, 438, 462, 484, 506, 528, 550];

export default function KarachiScene() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Mazar-e-Quaid and the Karachi skyline glittering beside the Arabian Sea under gold and green fireworks"
    >
      <defs>
        <linearGradient id="kh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08121F" />
          <stop offset="42%" stopColor="#04222C" />
          <stop offset="78%" stopColor="#0A3B48" />
          <stop offset="100%" stopColor="#0C4650" />
        </linearGradient>
        <linearGradient id="kh-marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#E6F1F4" />
          <stop offset="78%" stopColor="#B9D2D8" />
          <stop offset="100%" stopColor="#7FA3AC" />
        </linearGradient>
        <linearGradient id="kh-dome" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#DCEBEF" />
          <stop offset="100%" stopColor="#8FB2BB" />
        </linearGradient>
        <linearGradient id="kh-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D4A57" />
          <stop offset="45%" stopColor="#07303C" />
          <stop offset="100%" stopColor="#03151C" />
        </linearGradient>
        <linearGradient id="kh-portal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#2A7C68" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#072B34" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="kh-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCEBEF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#DCEBEF" stopOpacity="0" />
        </linearGradient>
        <Glow id="kh-gold" color="#D8B56A" opacity="0.66" />
        <Glow id="kh-green" color="#A9C0D5" opacity="0.5" />
        <Glow id="kh-white" color="#DCEBEF" opacity="0.62" />
      </defs>

      <rect width="900" height="560" fill="url(#kh-sky)" />

      <ellipse className="lm-aurora" cx="300" cy="200" rx="380" ry="140" fill="url(#kh-green)" />
      <ellipse
        className="lm-aurora lm-aurora-2"
        cx="680"
        cy="210"
        rx="320"
        ry="130"
        fill="url(#kh-gold)"
        opacity="0.55"
      />

      <Stars seed={202} count={86} maxY={350} />

      {/* Moon */}
      <circle cx="136" cy="82" r="52" fill="url(#kh-gold)" opacity="0.55" />
      <CrescentStar x={118} y={56} size={52} color="#FFF0BD" rotate={-16} />

      {/* Fireworks */}
      <Firework x={702} y={112} r={78} rays={22} color="#D8B56A" color2="#FFF6D5" delay={0} seed={41} />
      <Firework x={288} y={146} r={60} rays={18} color="#A9C0D5" color2="#FFFFFF" delay={1.1} seed={53} />
      <Firework
        x={512}
        y={66}
        r={44}
        rays={15}
        color="#FFFFFF"
        color2="#A9C0D5"
        delay={2}
        duration={4.9}
        seed={67}
      />

      {/* Distant Karachi skyline — left */}
      <g fill="#042530">
        <rect x="0" y="380" width="70" height="66" />
        <rect x="74" y="344" width="34" height="102" />
        <rect x="112" y="364" width="26" height="82" />
        <rect x="142" y="312" width="30" height="134" />
        <rect x="176" y="356" width="40" height="90" />
        <rect x="220" y="376" width="30" height="70" />
        <rect x="256" y="392" width="46" height="54" />
      </g>
      <g fill="#FFD27A" opacity="0.6">
        <rect x="82" y="356" width="4" height="5" />
        <rect x="92" y="372" width="4" height="5" />
        <rect x="82" y="390" width="4" height="5" />
        <rect x="150" y="326" width="4" height="5" />
        <rect x="160" y="342" width="4" height="5" />
        <rect x="150" y="362" width="4" height="5" />
        <rect x="160" y="384" width="4" height="5" />
        <rect x="152" y="404" width="4" height="5" />
        <rect x="190" y="370" width="4" height="5" />
        <rect x="202" y="388" width="4" height="5" />
        <rect x="190" y="408" width="4" height="5" />
        <rect x="28" y="394" width="4" height="5" />
        <rect x="44" y="410" width="4" height="5" />
      </g>

      {/* Distant Karachi skyline — right (Clifton) */}
      <g fill="#042530">
        <rect x="624" y="386" width="36" height="60" />
        <rect x="664" y="360" width="30" height="86" />
        <rect x="698" y="330" width="34" height="116" />
        <rect x="736" y="372" width="42" height="74" />
        <rect x="782" y="346" width="28" height="100" />
        <rect x="814" y="376" width="44" height="70" />
        <rect x="862" y="356" width="38" height="90" />
      </g>
      <g fill="#A9C0D5" opacity="0.55">
        <rect x="706" y="344" width="4" height="5" />
        <rect x="716" y="358" width="4" height="5" />
        <rect x="706" y="378" width="4" height="5" />
        <rect x="718" y="396" width="4" height="5" />
        <rect x="708" y="416" width="4" height="5" />
        <rect x="790" y="360" width="4" height="5" />
        <rect x="800" y="378" width="4" height="5" />
        <rect x="790" y="398" width="4" height="5" />
        <rect x="674" y="378" width="4" height="5" />
        <rect x="684" y="396" width="4" height="5" />
        <rect x="870" y="372" width="4" height="5" />
        <rect x="880" y="394" width="4" height="5" />
        <rect x="870" y="416" width="4" height="5" />
      </g>

      {/* Sea */}
      <rect x="0" y="446" width="900" height="114" fill="url(#kh-sea)" />
      <line x1="0" y1="446" x2="900" y2="446" stroke="#7FE3D2" strokeWidth="1" opacity="0.28" />

      {/* Mazar-e-Quaid */}
      <g>
        <ellipse cx="450" cy="330" rx="220" ry="180" fill="url(#kh-white)" opacity="0.5" />

        {/* Back minarets */}
        <rect x="340" y="274" width="11" height="120" fill="#BFD8DE" />
        <path d="M338 274 Q345.5 254 353 274 Z" fill="#E6F1F4" />
        <rect x="549" y="274" width="11" height="120" fill="#A5C3CA" />
        <path d="M547 274 Q554.5 254 562 274 Z" fill="#DCEBEF" />

        {/* Plinth steps */}
        <path d="M256 452 L644 452 L608 426 L292 426 Z" fill="#9FBEC6" />
        <path d="M292 426 L608 426 L584 406 L316 406 Z" fill="#D3E5E9" />
        <path d="M316 406 L584 406 L566 390 L334 390 Z" fill="#FFFFFF" />

        {/* Base building */}
        <rect x="326" y="316" width="248" height="76" fill="url(#kh-marble)" />
        <rect x="326" y="312" width="248" height="8" fill="#FFFFFF" />
        <rect x="326" y="388" width="248" height="4" fill="#7FA3AC" opacity="0.6" />

        {/* Front minarets */}
        <g>
          <rect x="306" y="252" width="15" height="142" fill="url(#kh-marble)" />
          <rect x="302" y="286" width="23" height="5" rx="2" fill="#FFFFFF" />
          <rect x="303" y="328" width="21" height="4" rx="2" fill="#DCEBEF" />
          <rect x="307" y="252" width="13" height="10" rx="2" fill="#E6F1F4" />
          <path d="M306 252 Q313.5 230 321 252 Z" fill="#FFFFFF" />
          <rect x="312.8" y="222" width="2.4" height="12" fill="#D8B56A" />
          <rect x="579" y="252" width="15" height="142" fill="url(#kh-marble)" />
          <rect x="575" y="286" width="23" height="5" rx="2" fill="#FFFFFF" />
          <rect x="576" y="328" width="21" height="4" rx="2" fill="#DCEBEF" />
          <rect x="580" y="252" width="13" height="10" rx="2" fill="#E6F1F4" />
          <path d="M579 252 Q586.5 230 594 252 Z" fill="#FFFFFF" />
          <rect x="585.8" y="222" width="2.4" height="12" fill="#D8B56A" />
        </g>

        {/* Arches */}
        {ARCH_CENTERS.map((cx, i) => {
          const center = i === 5 || i === 4;
          const w = center ? 19 : 9;
          const top = center ? 332 : 348;
          return (
            <path
              key={cx}
              d={`M${cx - w / 2} 388 L${cx - w / 2} ${top + 14} Q${cx} ${top - 14} ${cx + w / 2} ${top + 14} L${cx + w / 2} 388 Z`}
              fill="url(#kh-portal)"
              opacity={center ? 0.95 : 0.72}
            />
          );
        })}

        {/* Drum + dome */}
        <rect x="398" y="296" width="104" height="20" rx="3" fill="#E6F1F4" />
        <rect x="396" y="294" width="108" height="6" rx="3" fill="#FFFFFF" />
        <path d="M390 296 C390 262 414 248 450 208 C486 248 510 262 510 296 Z" fill="url(#kh-dome)" />
        <path d="M450 208 C432 244 414 264 404 296 L450 296 Z" fill="#FFFFFF" opacity="0.45" />
        <rect x="448.4" y="188" width="3.2" height="22" fill="#D8B56A" />
        <CrescentStar x={436} y={166} size={30} color="#D8B56A" rotate={-16} glow />

        {/* Platform accent lights */}
        {[300, 350, 400, 450, 500, 550, 600].map((x, i) => (
          <circle key={x} className="lm-bulb" cx={x} cy="444" r="2.4" fill="#F1DFAD" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>

      {/* Sea reflections */}
      <g>
        <rect x="392" y="452" width="116" height="86" fill="url(#kh-reflect)" opacity="0.55" />
        <ellipse cx="450" cy="474" rx="120" ry="8" fill="#DCEBEF" opacity="0.2" />
        <ellipse cx="450" cy="496" rx="82" ry="5" fill="#DCEBEF" opacity="0.14" />
        <ellipse cx="702" cy="478" rx="66" ry="7" fill="#D8B56A" opacity="0.22" />
        <ellipse cx="702" cy="502" rx="42" ry="4" fill="#D8B56A" opacity="0.14" />
        <ellipse cx="288" cy="482" rx="46" ry="6" fill="#A9C0D5" opacity="0.2" />
        <ellipse cx="288" cy="506" rx="30" ry="4" fill="#A9C0D5" opacity="0.12" />
      </g>

      {/* Wave lines */}
      <g fill="none" stroke="#9BE8DF" strokeLinecap="round" opacity="0.3">
        <path d="M40 482 Q90 474 140 482 T240 482" strokeWidth="1.4" />
        <path d="M610 494 Q670 486 730 494 T850 494" strokeWidth="1.4" />
        <path d="M210 520 Q270 512 330 520 T450 520" strokeWidth="1.8" />
        <path d="M510 538 Q580 528 650 538 T790 538" strokeWidth="1.8" />
        <path d="M60 546 Q120 538 180 546 T300 546" strokeWidth="1.4" />
        <path d="M620 462 Q660 456 700 462 T780 462" strokeWidth="1.2" />
      </g>

      {/* Little sailboat */}
      <g transform="translate(794 492)">
        <path d="M-16 6 L16 6 L10 14 L-10 14 Z" fill="#03151C" />
        <rect x="-1" y="-26" width="2" height="32" fill="#03151C" />
        <path d="M2 -25 L18 2 L2 2 Z" fill="#E6F1F4" opacity="0.5" />
        <circle cx="-12" cy="2" r="10" fill="url(#kh-gold)" opacity="0.7" />
        <circle cx="-12" cy="2" r="2.2" fill="#F1DFAD" />
      </g>

      {/* Sea-front promenade hint */}
      <path d="M0 560 L0 548 Q200 534 450 542 T900 540 L900 560 Z" fill="#021014" />

      <Sparkle4 x={96} y={196} size={9} delay={0.5} />
      <Sparkle4 x={602} y={112} size={8} delay={1.6} />
      <Sparkle4 x={820} y={238} size={10} delay={2.4} />
    </svg>
  );
}
