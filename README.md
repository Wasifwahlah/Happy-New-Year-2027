# Happy New Year 2027 — Celebrating All Pakistan

An interactive New Year 2027 celebration for Pakistan: a live PKT countdown, click-to-burst fireworks, an animated journey across six landmarks, a nation's wish wall and a personalised greeting card you can download as a PNG.

**Concept · Design · Development:** Muhammad Wasif Wahlah
**Email:** wahlahfsd340@gmail.com · **Phone / WhatsApp:** 03001551340

---

## Highlights

- **Preloader & Hero** — cinematic reveal, a live countdown to midnight PKT (`31 Dec 2026, 7:00 PM UTC`), and a starry sky where every click launches a firework.
- **Ribbon ticker** — a seamless bilingual marquee with the New Year message.
- **Journey across Pakistan** — six hand-built animated SVG scenes (Hunza, Karachi, Islamabad, Lahore, Peshawar, Quetta) plus a closing "every city in between" card. Pinned horizontal scroll on desktop, swipeable snap rail on mobile and reduced-motion setups.
- **The Night (`#night`)** — a Pakistan Standard Time programme that adapts to the current date: upcoming schedule, live "now" state on 31 December and an arrived state from 1 January 2027.
- **Wish Wall (`#wishes`)** — add a wish with your name and city from a list of 24 cities; wishes appear instantly in the marquee and are saved locally in the browser.
- **Greeting Card (`#card`)** — enter a name and city, pick Emerald Gold, Midnight Sapphire or Ivory Heritage, and download a personalised 1600 × 1000 PNG pass with a deterministic serial number.
- **Ambience** — optional sound toggle (synthesised Web Audio chimes, no audio files), custom cursor, floating fireworks overlay and a footer with full owner contact details.
- **Responsive & accessible** — fluid type, short-viewport hero tuning, reduced-motion fallbacks, keyboard-friendly controls and semantic landmarks.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4 + custom design system in `app/globals.css` |
| Animation | GSAP 3 + ScrollTrigger, Framer Motion, Lenis smooth scroll |
| Graphics | Hand-drawn SVG landmark scenes, custom HTML5 canvas fireworks and card renderer |
| Icons | lucide-react |
| Fonts | Syne, Plus Jakarta Sans, JetBrains Mono, Noto Nastaliq Urdu via `next/font/google` |

## Getting Started

Requires Node.js 20.9 or newer.

```bash
cd pakistan-new-year-2027
npm install        # only if node_modules is missing
npm run dev        # start development server (http://localhost:3000)
```

Other scripts:

```bash
npm run lint       # ESLint (Next.js core-web-vitals)
npm run build      # production build
npm run start      # serve the production build
```

To preview on a specific port: `npm run dev -- -p 3100`.

## Project Structure

```text
app/
  layout.js          Fonts, metadata, Open Graph and theme colour
  page.js            Page composition and JSON-LD event data
  globals.css        Design system, section styles, keyframes, reduced-motion rules
  icon.svg           Favicon mark
components/
  Preloader.jsx      Boot sequence and reveal
  Navbar.jsx         Desktop nav and mobile drawer
  Hero.jsx           Headline, countdown, click fireworks
  Countdown.jsx      PKT countdown logic
  RibbonTicker.jsx   Marquee band
  Journey.jsx        Pinned/scrollable landmark journey
  landmarks/         Six animated SVG scenes + shared SceneKit
  Programme.jsx      Date-aware night schedule
  WishWall.jsx       Marquee, wish form, local persistence
  GreetingCard.jsx   Card personalisation, preview and PNG export
  Footer.jsx         Explore links, owner card and contacts
  SoundToggle.jsx    Synthesised ambient chimes
  CustomCursor.jsx   Pointer glow and trail
  FireworksCanvas.jsx / FireworksOverlay.jsx   Celebration bursts
  SmoothScroll.jsx / Magnetic.jsx / BrandMark.jsx / LandmarkArt.jsx
lib/
  data.js            Cities, seed wishes, landmark content, themes, programme
  cardRenderer.js    1600 × 1000 canvas card renderer
  fireworks.js       Particle engine and burst presets
  celebrate.js       Shared celebration event helper
  art.js             Flag and decorative SVG data
```

## Good to Know

- **Countdown target:** New Year 2027 in Pakistan Standard Time — `2026-12-31T19:00:00.000Z`.
- **Wish storage:** wishes and the last-used name/city are kept in `localStorage` (`pk-wishes-2027`, `pk-wish-profile-2027`). Nothing is sent to a server.
- **Card export:** rendering and PNG encoding happen entirely in the browser; the serial number is derived from the entered name and city.
- **Sharing:** the card's share action uses the Web Share API when available and falls back to downloading the PNG.
- **Fonts:** loaded at build time through `next/font/google`, exposed as `--font-syne`, `--font-jakarta`, `--font-jetbrains` and `--font-nastaliq`.
- **Reduced motion:** animations, smooth scrolling, marquees and custom cursor are disabled or simplified when `prefers-reduced-motion: reduce` is set.

## Deployment

The project is a standard Next.js app and can be deployed to Vercel or any Node.js host:

```bash
npm run build
npm run start
```

Update `SITE_URL` in `app/layout.js` and the JSON-LD URLs in `app/page.js` if you attach a custom domain.

---

© 2027 Pakistan New Year Celebration. Crafted with care for Pakistan by **Muhammad Wasif Wahlah**.
