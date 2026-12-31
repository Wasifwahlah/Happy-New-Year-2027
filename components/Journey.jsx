"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import LandmarkArt from "@/components/LandmarkArt";
import BrandMark from "@/components/BrandMark";
import { LANDMARKS } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * "Journey Across Pakistan" — a horizontal rail of six illustrated landmarks
 * plus a closing call-to-action.
 *
 *  - ≥1024px with motion allowed: the section pins and the rail travels
 *    horizontally, driven by vertical scroll (GSAP ScrollTrigger).
 *  - Smaller screens or reduced motion: the rail is a native swipeable,
 *    snap-scrolling strip.
 */
export default function Journey() {
  const sectionRef = useRef(null);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const pinnedRef = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    if (!section || !rail || !track) return;

    const count = LANDMARKS.length;

    const updateFill = (progress) => {
      const p = Math.min(1, Math.max(0, progress));
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
      const idx = Math.min(count - 1, Math.floor(p * (count + 0.5)));
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const mm = gsap.matchMedia();

    // ---- Desktop pinned horizontal scroll -------------------------------
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      pinnedRef.current = true;
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateFill(self.progress),
          onRefresh: (self) => updateFill(self.progress),
        },
      });

      return () => {
        pinnedRef.current = false;
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    // ---- Heading reveal (all motion-friendly viewports) -----------------
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".journey-head-left > *", {
        y: 44,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      });
      gsap.from(".journey-head-right", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      });
    });

    // ---- Swipe rail (mobile + reduced motion) ---------------------------
    let raf = 0;
    const measureRail = () => {
      raf = 0;
      if (pinnedRef.current) return;
      const max = rail.scrollWidth - rail.clientWidth;
      const p = max > 0 ? rail.scrollLeft / max : 0;
      updateFill(p);
    };
    const onRailScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(measureRail);
    };

    rail.addEventListener("scroll", onRailScroll, { passive: true });
    window.addEventListener("resize", onRailScroll);

    // Initial paint after layout settles.
    const initTimer = window.setTimeout(() => {
      if (!pinnedRef.current) measureRail();
    }, 150);

    return () => {
      window.clearTimeout(initTimer);
      if (raf) window.cancelAnimationFrame(raf);
      rail.removeEventListener("scroll", onRailScroll);
      window.removeEventListener("resize", onRailScroll);
      mm.revert();
    };
  }, []);

  const current = LANDMARKS[active] || LANDMARKS[0];

  return (
    <section id="journey" ref={sectionRef} className="journey-section">
      <div className="journey-backdrop" aria-hidden="true" />

      <div className="journey-viewport">
        <div className="journey-head">
          <div className="journey-head-left">
            <p className="section-kicker">Journey Across Pakistan</p>
            <h2 className="journey-title display-title">
              One Nation.
              <span className="block gold-text">Many Celebrations.</span>
            </h2>
          </div>
          <div className="journey-head-right">
            <p className="journey-lead">
              From the minarets of Lahore to the snowlit peaks of Hunza, travel through six
              unforgettable landmarks as every corner of Pakistan welcomes 2027 with light, hope
              and pride.
            </p>
            <div className="journey-head-meta">
              <span className="inline-flex items-center gap-2">
                <span className="journey-pulse" aria-hidden="true" />
                06 landmarks · 01 midnight
              </span>
              <span className="journey-head-hint">
                <span className="hidden lg:inline">Scroll to travel</span>
                <span className="lg:hidden">Swipe to travel</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        <div className="journey-rail no-scrollbar" ref={railRef}>
          <div className="journey-track" ref={trackRef}>
            {LANDMARKS.map((lm, index) => (
              <article
                key={lm.id}
                className={`landmark-card ${index === active ? "is-current" : ""}`}
                style={{ "--lm-accent": lm.accent }}
                aria-label={`${lm.city} — ${lm.title}`}
              >
                <div className="landmark-visual">
                  <div className="landmark-art">
                    <LandmarkArt id={lm.id} />
                  </div>
                  <div className="landmark-visual-shade" aria-hidden="true" />
                  <div className="landmark-visual-top">
                    <span className="landmark-province">
                      <span className="landmark-dot" aria-hidden="true" />
                      {lm.province}
                    </span>
                    <span className="landmark-urdu font-urdu" lang="ur" dir="rtl">
                      {lm.urdu}
                    </span>
                  </div>
                  <span className="landmark-num" aria-hidden="true">
                    {lm.index}
                  </span>
                  <div className="landmark-visual-foot">
                    <span className="landmark-badge">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {lm.badge}
                    </span>
                  </div>
                </div>

                <div className="landmark-body">
                  <div className="landmark-head">
                    <div className="landmark-heading">
                      <p className="landmark-city">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {lm.city}
                      </p>
                      <h3 className="landmark-title">{lm.title}</h3>
                    </div>
                    <span className="landmark-index" aria-hidden="true">
                      {lm.index} / 06
                    </span>
                  </div>

                  <div className="landmark-copy">
                    <p className="landmark-tagline">{lm.tagline}</p>
                    <p className="landmark-desc">{lm.description}</p>
                  </div>

                  <ul className="landmark-meta" aria-label="Highlights">
                    {lm.meta.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            {/* Closing card */}
            <article className="landmark-outro" aria-label="And every city in between">
              <div className="landmark-outro-glow" aria-hidden="true" />
              <div className="landmark-outro-inner">
                <BrandMark className="h-14 w-14 sm:h-16 sm:w-16" id="journey" />
                <p className="landmark-outro-kicker font-mono">And Every City In Between</p>
                <h3 className="landmark-outro-title display-title">
                  Pakistan
                  <span className="block gold-text">Zindabad</span>
                </h3>
                <p className="landmark-outro-text">
                  From Karachi&apos;s shores to Khunjerab&apos;s pass, every street, every home and every
                  heart is united tonight. Add your voice to the celebration.
                </p>
                <div className="landmark-outro-foot">
                  <a href="#wishes" className="btn-gold !px-6 !py-3.5 text-sm">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Send Your Wish
                  </a>
                  <a href="#card" className="btn-ghost !px-6 !py-3.5 text-sm">
                    Create Your Card
                    <ArrowUpRight className="h-4 w-4 text-[#D8B56A]" aria-hidden="true" />
                  </a>
                </div>
                <p className="landmark-outro-urdu font-urdu" lang="ur" dir="rtl">
                  ہم سب کا پاکستان
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="journey-foot">
          <div className="journey-foot-live" aria-live="polite">
            <span className="journey-foot-count">{current.index}</span>
            <span className="journey-foot-sep" aria-hidden="true">
              /
            </span>
            <span className="journey-foot-total font-mono">06</span>
            <span className="journey-foot-place">
              <MapPin className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
              {current.city}
            </span>
          </div>
          <div className="journey-foot-track" aria-hidden="true">
            <span ref={fillRef} className="journey-foot-fill" />
          </div>
          <span className="journey-foot-hint">
            <span className="hidden lg:inline">Keep scrolling to travel east to west</span>
            <span className="lg:hidden">Swipe the cards</span>
          </span>
        </div>
      </div>
    </section>
  );
}
