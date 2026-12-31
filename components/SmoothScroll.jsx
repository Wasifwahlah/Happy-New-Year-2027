"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger.
 * Scrolling stays locked while the intro preloader plays, then unlocks
 * on the `pk-preloader-done` event. Anchor links are routed through
 * Lenis for cinematic in-page travel.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let refreshTimer = 0;

    const refresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    if (reduce) {
      window.addEventListener("pk-preloader-done", refresh, { once: true });
      return () => {
        window.clearTimeout(refreshTimer);
        window.removeEventListener("pk-preloader-done", refresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.25,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const ticker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    let unlocked = false;
    let menuOpen = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      if (!menuOpen) lenis.start();
      ScrollTrigger.refresh();
    };

    // The mobile menu asks Lenis to pause while it is open.
    const onMenu = (event) => {
      menuOpen = Boolean(event?.detail?.open);
      if (menuOpen) lenis.stop();
      else if (unlocked) lenis.start();
    };
    window.addEventListener("pk-menu", onMenu);

    lenis.stop();
    if (html.dataset.preloader === "done") unlock();
    else window.addEventListener("pk-preloader-done", unlock, { once: true });

    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;

      let target = null;
      try {
        target = document.querySelector(hash);
      } catch {
        target = null;
      }
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      lenis.scrollTo(top, {
        duration: 1.35,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pk-preloader-done", unlock);
      window.removeEventListener("pk-menu", onMenu);
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  return null;
}
