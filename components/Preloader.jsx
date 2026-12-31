"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { CRESCENT_PATH, STAR_PATH } from "@/lib/art";

/**
 * Opening ceremony for the experience:
 *  - draws the crescent & star in gold strokes
 *  - rolls 2026 into 2027
 *  - fills a progress bar, then parts two emerald curtains
 * The moment the curtains begin to open it marks the document as ready
 * (`data-preloader="done"`), unlocks scrolling and broadcasts
 * `pk-preloader-done` so the hero and fireworks can take over.
 */
export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const doneRef = useRef(false);
  const tlRef = useRef(null);

  const markReady = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    const html = document.documentElement;
    html.dataset.preloader = "done";
    document.body.classList.remove("loading");
    window.dispatchEvent(new CustomEvent("pk-preloader-done"));
    onDone?.();
  }, [onDone]);

  const reveal = useCallback(() => {
    // Reveal the site while the curtains are still parting.
    markReady();
  }, [markReady]);

  const finish = useCallback(() => {
    markReady();
    document.body.classList.remove("loading");
    if (rootRef.current) rootRef.current.style.display = "none";
  }, [markReady]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Guard against double-invocation in React strict mode.
    if (doneRef.current) {
      root.style.display = "none";
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      markReady();
      const hideTimer = window.setTimeout(() => {
        if (rootRef.current) rootRef.current.style.display = "none";
      }, 80);
      return () => window.clearTimeout(hideTimer);
    }

    let skipped = false;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });
      tlRef.current = tl;

      tl.set(".curtain-top", { yPercent: 0 })
        .set(".curtain-bottom", { yPercent: 0 })
        .fromTo(
          ".pre-ring",
          { scale: 0.78, opacity: 0, rotate: -40 },
          { scale: 1, opacity: 1, rotate: 0, duration: 1.0, ease: "back.out(1.5)" },
          0
        )
        .fromTo(
          ".pre-crescent",
          { strokeDashoffset: 560, opacity: 0.2 },
          { strokeDashoffset: 0, opacity: 1, duration: 1.35, ease: "power2.inOut" },
          0.15
        )
        .fromTo(
          ".pre-star",
          { strokeDashoffset: 260, opacity: 0.1, rotate: -36, transformOrigin: "138px 82px" },
          {
            strokeDashoffset: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.85,
            ease: "power2.inOut",
            transformOrigin: "138px 82px",
          },
          0.95
        )
        .to(".pre-glow", { opacity: 1, scale: 1.18, duration: 0.8, ease: "power2.out" }, 0.55)
        .fromTo(".pre-eyebrow", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.5)
        .fromTo(
          ".pre-word",
          { autoAlpha: 0, yPercent: 85, rotateX: -48 },
          { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 0.75, stagger: 0.075, ease: "expo.out" },
          0.72
        )
        .fromTo(".pre-urdu", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 1.12)
        // 2026 rolls up and away while 2027 rolls in.
        .fromTo(
          ".pre-year-old",
          { yPercent: 0, autoAlpha: 1, rotateX: 0 },
          { yPercent: -110, autoAlpha: 0, rotateX: 55, duration: 0.7, ease: "power3.in" },
          1.45
        )
        .fromTo(
          ".pre-year-new",
          { yPercent: 115, autoAlpha: 0, rotateX: -70 },
          { yPercent: 0, autoAlpha: 1, rotateX: 0, duration: 0.95, ease: "expo.out" },
          1.62
        )
        .fromTo(".pre-sub", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.95)
        .fromTo(".pre-bar-fill", { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.55)
        .fromTo(".pre-meta", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 1.1)
        .fromTo(".pre-skip", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.9)
        // Hold a beat, then fade the centre and part the curtains.
        .to(".pre-center", { autoAlpha: 0, y: -26, scale: 0.97, duration: 0.55, ease: "power2.in" }, 2.55)
        .to(".pre-skip", { autoAlpha: 0, duration: 0.3 }, 2.55)
        .add(reveal, 2.95)
        .to(".curtain-top", { yPercent: -100, duration: 1.15, ease: "power4.inOut" }, 2.95)
        .to(".curtain-bottom", { yPercent: 100, duration: 1.15, ease: "power4.inOut" }, 2.95)
        .set(root, { display: "none" });
    }, root);

    const skip = () => {
      if (skipped || doneRef.current) return;
      skipped = true;
      window.removeEventListener("keydown", onKey);
      tlRef.current?.kill();
      gsap.to(root, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
        onComplete: finish,
      });
    };

    const onKey = (event) => {
      if (event.key === "Escape" || event.key === "Enter") skip();
    };

    window.addEventListener("keydown", onKey);
    root.querySelector(".pre-skip")?.addEventListener("click", skip);

    return () => {
      window.removeEventListener("keydown", onKey);
      root.querySelector(".pre-skip")?.removeEventListener("click", skip);
      ctx.revert();
    };
  }, [finish, markReady, reveal]);

  return (
    <div ref={rootRef} className="preloader fixed inset-0 z-[300] flex items-center justify-center overflow-hidden" role="status" aria-label="Opening the 2027 celebration">
      {/* Curtains */}
      <div className="curtain-top absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#060D17]">
        <div className="pre-curtain-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(1,65,28,0.55),transparent_72%)]" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D8B56A]/70 to-transparent" aria-hidden="true" />
      </div>
      <div className="curtain-bottom absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#060D17]">
        <div className="pre-curtain-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(1,65,28,0.55),transparent_72%)]" aria-hidden="true" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D8B56A]/70 to-transparent" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="pre-center relative z-10 flex w-full flex-col items-center px-6 text-center">
        <div className="relative mb-7">
          <div
            className="pre-glow absolute inset-0 rounded-full opacity-0"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle, rgba(255,215,0,0.3) 0%, rgba(1,65,28,0.4) 40%, transparent 72%)",
              filter: "blur(14px)",
              transform: "scale(0.9)",
            }}
          />
          <svg width="176" height="176" viewBox="0 0 200 200" fill="none" className="relative" aria-hidden="true">
            <defs>
              <filter id="pre-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="pre-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5E8C2" />
                <stop offset="48%" stopColor="#D8B56A" />
                <stop offset="100%" stopColor="#B9914B" />
              </linearGradient>
            </defs>
            <circle className="pre-ring" cx="100" cy="100" r="92" stroke="rgba(255,215,0,0.3)" strokeWidth="1" strokeDasharray="2 8" style={{ transformOrigin: "100px 100px" }} />
            <circle cx="100" cy="100" r="82" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle cx="100" cy="100" r="72" stroke="rgba(125,255,178,0.12)" strokeWidth="1" strokeDasharray="40 14 4 14" />
            <g transform="translate(100 100) scale(0.62) translate(-99 -97)">
              <path
                className="pre-crescent"
                d={CRESCENT_PATH}
                stroke="url(#pre-gold-stroke)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#pre-glow-filter)"
                style={{ strokeDasharray: 560, strokeDashoffset: 560 }}
              />
              <path
                className="pre-star"
                d={STAR_PATH}
                stroke="url(#pre-gold-stroke)"
                strokeWidth="3.6"
                strokeLinejoin="round"
                filter="url(#pre-glow-filter)"
                style={{ strokeDasharray: 260, strokeDashoffset: 260 }}
              />
            </g>
          </svg>
        </div>

        <p className="pre-eyebrow font-mono text-[10px] tracking-[0.5em] text-[#D7C696] uppercase sm:text-[11px]">
          Islamic Republic of Pakistan
        </p>

        <h1 className="pre-title display-title mt-4 mb-1 text-[clamp(28px,6vw,64px)] leading-[0.95] text-white" aria-label="Happy New Year 2027">
          <span className="inline-flex flex-wrap justify-center gap-x-[0.26em] gap-y-1" aria-hidden="true">
            <span className="pre-word inline-block">HAPPY</span>
            <span className="pre-word inline-block">NEW</span>
            <span className="pre-word inline-block">YEAR</span>
          </span>
        </h1>

        <p className="pre-urdu font-urdu text-[clamp(20px,3.4vw,34px)] leading-[1.7] text-[#F1DFAD]" lang="ur" dir="rtl" aria-hidden="true">
          نیا سال مبارک ہو
        </p>

        <div className="pre-year-roll" aria-hidden="true">
          <span className="pre-year-old">2026</span>
          <span className="pre-year-new gold-text">2027</span>
        </div>

        <p className="pre-sub font-body mt-1 text-[11px] tracking-[0.34em] text-white/65 uppercase sm:text-xs">
          Celebrating Every Corner of Pakistan
        </p>

        <div className="pre-bar-wrap mt-8 w-[min(68vw,300px)]">
          <div className="pre-bar">
            <span className="pre-bar-fill" />
          </div>
          <p className="pre-meta">
            <span>Lighting the skies</span>
            <span className="font-mono">PKT · 31.12.2026</span>
          </p>
        </div>

        <button type="button" className="pre-skip" aria-label="Skip intro">
          Skip intro
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
