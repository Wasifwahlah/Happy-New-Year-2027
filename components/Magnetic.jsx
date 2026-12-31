"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Gently pulls its child towards the pointer on fine-pointer devices.
 * Falls back to a plain wrapper on touch screens and for reduced motion.
 */
export default function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.set(el, { x: 0, y: 0 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

    let bounds = null;
    const measure = () => {
      // Temporarily clear the offset so the bounds reflect the resting spot.
      gsap.set(el, { x: 0, y: 0 });
      bounds = el.getBoundingClientRect();
    };

    const onMove = (event) => {
      if (!bounds) measure();
      if (!bounds) return;
      const relX = (event.clientX - (bounds.left + bounds.width / 2)) * strength;
      const relY = (event.clientY - (bounds.top + bounds.height / 2)) * strength;
      xTo(Math.max(-28, Math.min(28, relX)));
      yTo(Math.max(-22, Math.min(22, relY)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      bounds = null;
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength]);

  return (
    <span ref={ref} className={`magnetic inline-flex ${className}`.trim()}>
      {children}
    </span>
  );
}
