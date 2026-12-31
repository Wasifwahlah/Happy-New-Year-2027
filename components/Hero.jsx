"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, MousePointer2, Rocket, Sparkles } from "lucide-react";
import FireworksCanvas from "@/components/FireworksCanvas";
import Countdown from "@/components/Countdown";
import Magnetic from "@/components/Magnetic";
import { PakistanFlag } from "@/lib/art";
import { launchSky } from "@/lib/celebrate";

const TITLE_WORDS = ["HAPPY", "NEW", "YEAR"];
const YEAR_DIGITS = ["2", "0", "2", "7"];

const STARS = [
  { top: "10%", left: "6%", size: 3, delay: "0s", opacity: 0.75 },
  { top: "18%", left: "22%", size: 2, delay: "0.8s", opacity: 0.55 },
  { top: "8%", left: "38%", size: 2, delay: "1.6s", opacity: 0.5 },
  { top: "22%", left: "56%", size: 3, delay: "0.4s", opacity: 0.65 },
  { top: "12%", left: "72%", size: 2, delay: "2.1s", opacity: 0.55 },
  { top: "26%", left: "88%", size: 3, delay: "1.2s", opacity: 0.7 },
  { top: "42%", left: "4%", size: 2, delay: "0.9s", opacity: 0.45 },
  { top: "52%", left: "94%", size: 2, delay: "1.9s", opacity: 0.5 },
  { top: "64%", left: "9%", size: 3, delay: "2.4s", opacity: 0.45 },
  { top: "7%", left: "48%", size: 2, delay: "2.8s", opacity: 0.6 },
  { top: "34%", left: "30%", size: 2, delay: "1.1s", opacity: 0.4 },
  { top: "36%", left: "68%", size: 2, delay: "0.2s", opacity: 0.45 },
];

const Hero = forwardRef(function Hero(props, ref) {
  const sectionRef = useRef(null);
  const fwRef = useRef(null);
  const tiltRef = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      burst(x, y, opts) {
        fwRef.current?.burst(x, y, opts);
      },
      launch(x, y, opts) {
        fwRef.current?.launch(x, y, opts);
      },
    }),
    []
  );

  const handlePointerDown = useCallback((event) => {
    // Only mouse/pen pointers launch fireworks so a scroll swipe never fires them.
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    if (event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("a, button, input, select, textarea, label, [data-no-burst]")) return;
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    fwRef.current?.burst(event.clientX - rect.left, event.clientY - rect.top);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let play = null;
    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.set(".hero-badge", { autoAlpha: 0, y: 22 });
      gsap.set(".hero-char", { autoAlpha: 0, yPercent: 118, rotateX: -58 });
      gsap.set(".hero-year-glow", { autoAlpha: 0, scale: 0.55 });
      gsap.set(".hero-sub", { autoAlpha: 0, y: 24 });
      gsap.set(".hero-countdown", { autoAlpha: 0, y: 34, scale: 0.96 });
      gsap.set(".hero-cta", { autoAlpha: 0, y: 22 });
      gsap.set(".hero-foot-item", { autoAlpha: 0, y: 14 });
      gsap.set(".hero-side", { autoAlpha: 0 });
      gsap.set(".scroll-dot", { autoAlpha: 0 });

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" }, paused: true });
      timeline
        .to(".hero-badge", { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
        .to(".hero-year-glow", { autoAlpha: 1, scale: 1, duration: 1.5, ease: "power2.out" }, 0.15)
        .to(
          ".hero-word-title .hero-char",
          { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1.05, stagger: 0.05, ease: "expo.out" },
          0.2
        )
        .to(
          ".hero-year .hero-char",
          { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1.25, stagger: 0.09, ease: "expo.out" },
          0.36
        )
        .to(".hero-sub", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.85)
        .to(
          ".hero-countdown",
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" },
          1.0
        )
        .to(".hero-cta", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.09 }, 1.12)
        .to(".hero-foot-item", { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08 }, 1.25)
        .to(".hero-side", { autoAlpha: 1, duration: 0.9 }, 1.2)
        .to(".scroll-dot", { autoAlpha: 1, duration: 0.8 }, 1.5);

      play = () => timeline.play();

      if (html.dataset.preloader === "done") play();
      else window.addEventListener("pk-preloader-done", play, { once: true });
    }, section);

    // Magnetic 3D tilt for the giant year.
    let tiltCleanup = null;
    if (fine && !reduce && tiltRef.current) {
      const el = tiltRef.current;
      gsap.set(el, { transformPerspective: 1100, transformOrigin: "50% 50%" });
      const rotX = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
      const rotY = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });

      const onMove = (event) => {
        const rect = section.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        rotY(gsap.utils.clamp(-1, 1, nx) * 9);
        rotX(gsap.utils.clamp(-1, 1, -ny) * 7);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
      };

      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      tiltCleanup = () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(el);
      };
    }

    return () => {
      if (play) window.removeEventListener("pk-preloader-done", play);
      tiltCleanup?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      className="hero-section relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#08121F] pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Interactive fireworks sky */}
      <div className="hero-sky" aria-hidden="true">
        <FireworksCanvas ref={fwRef} />
      </div>

      {/* Atmospheric layers */}
      <div className="hero-aura" aria-hidden="true" />
      <div className="hero-beams" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-stars" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="hero-star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              "--star-opacity": star.opacity,
            }}
          />
        ))}
      </div>
      <div className="hero-vignette" aria-hidden="true" />

      <span className="hero-side hero-side-left" aria-hidden="true">
        31 Â· 12 Â· 2026 â€” 00:00 PKT
      </span>
      <span className="hero-side hero-side-right" aria-hidden="true">
        UNITED IN JOY Â· CELEBRATING ALL PAKISTAN
      </span>

      {/* Content */}
      <div className="hero-inner relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 text-center sm:px-8">
        <div className="hero-badge">
          <PakistanFlag className="h-4 w-6 rounded-[3px] shadow-[0_2px_10px_rgba(0,0,0,0.45)]" />
          <span>Pakistan New Year Celebration · 2027</span>
          <Sparkles className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
        </div>

        <h1 className="hero-title" aria-label="Happy New Year 2027">
          <span className="hero-line hero-line-title" aria-hidden="true">
            {TITLE_WORDS.map((word) => (
              <span key={word} className="hero-word hero-word-title">
                {word.split("").map((char, index) => (
                  <span key={`${char}-${index}`} className="hero-char-wrap">
                    <span className="hero-char hero-char-title">{char}</span>
                  </span>
                ))}
              </span>
            ))}
          </span>

          <span className="hero-line hero-year" aria-hidden="true">
            <span className="hero-year-glow" />
            <span ref={tiltRef} className="hero-year-tilt">
              {YEAR_DIGITS.map((digit, index) => (
                <span key={`${digit}-${index}`} className="hero-char-wrap hero-year-wrap">
                  <span className="hero-char hero-char-year hero-char-gold">{digit}</span>
                </span>
              ))}
            </span>
          </span>
        </h1>

        <p className="hero-sub">
          United in Joy, <span className="hero-sub-em">Celebrating Pakistan</span>
        </p>
        <p className="hero-sub hero-cities">
          Karachi Â· Lahore Â· Islamabad Â· Peshawar Â· Quetta Â· Hunza Â· &amp; beyond
        </p>

        <div className="hero-countdown">
          <Countdown />
        </div>

        <div className="hero-actions">
          <Magnetic strength={0.2}>
            <a href="#wishes" className="btn-gold hero-cta group !px-6 !py-3.5 text-sm sm:!px-7">
              <Sparkles
                className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12"
                aria-hidden="true"
              />
              Send Your Wish
              <ArrowRight
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a href="#journey" className="btn-ghost hero-cta !px-6 !py-3.5 text-sm sm:!px-7">
              <Rocket
                className="h-4 w-4 text-[#D8B56A] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              Explore the Journey
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => launchSky({ mode: "finale" })}
            className="hero-cta hero-sky-btn"
          >
            <Sparkles className="h-4 w-4 text-[#D8B56A]" aria-hidden="true" />
            Light the Sky
          </button>
        </div>

        <div className="hero-foot">
          <span className="hero-foot-item">
            <MousePointer2 className="h-3.5 w-3.5 text-[#D8B56A]/80" aria-hidden="true" />
            Click anywhere on the sky to launch a firework
          </span>
          <span className="hero-foot-dot" aria-hidden="true" />
          <span className="hero-foot-item">
            <span className="hero-foot-live" aria-hidden="true" />
            Live from Asia/Karachi
          </span>
        </div>
      </div>

      <a href="#journey" className="scroll-dot" aria-label="Scroll to explore the journey">
        <span className="scroll-dot-label">Scroll</span>
        <span className="scroll-dot-track">
          <span className="scroll-dot-ball" />
        </span>
      </a>
    </section>
  );
});

export default Hero;
