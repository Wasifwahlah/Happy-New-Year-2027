"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const DUST_COLORS = ["#D8B56A", "#F5E8C2", "#A9C0D5", "#FFFFFF"];

/**
 * Custom magnetic cursor for fine-pointer devices:
 *  - a crisp golden core with a trailing ring (GSAP quickTo)
 *  - a streak of golden stardust rendered on a lightweight canvas
 *  - the ring blooms over interactive elements
 * Completely disabled on touch devices and for reduced-motion visitors.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const canvas = canvasRef.current;
    if (!ring || !dot || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    // ---- Canvas stardust field -------------------------------------------
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Pre-render a soft glow sprite for each dust colour (cheap to draw).
    const sprites = new Map();
    DUST_COLORS.forEach((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = 32;
      sprite.height = 32;
      const sctx = sprite.getContext("2d");
      const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.22, color);
      grad.addColorStop(0.55, `${color}66`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 32, 32);
      sprites.set(color, sprite);
    });

    const dust = [];
    const MAX_DUST = 72;

    const spawnDust = (x, y, count = 1, burst = false) => {
      for (let i = 0; i < count; i++) {
        if (dust.length >= MAX_DUST) dust.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 0.8 + Math.random() * 2.4 : 0.12 + Math.random() * 0.5;
        dust.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          // Drift mostly downward like falling stardust, with a soft scatter.
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.7 + 0.25,
          life: 1,
          decay: 0.016 + Math.random() * 0.022,
          size: burst ? 7 + Math.random() * 9 : 5 + Math.random() * 8,
          sprite: sprites.get(DUST_COLORS[(Math.random() * DUST_COLORS.length) | 0]),
          twinkle: Math.random() * Math.PI * 2,
          gravity: 0.006 + Math.random() * 0.01,
        });
      }
    };

    const renderDust = () => {
      ctx.clearRect(0, 0, vw, vh);
      ctx.globalCompositeOperation = "lighter";
      for (let i = dust.length - 1; i >= 0; i--) {
        const p = dust[i];
        p.life -= p.decay;
        if (p.life <= 0) {
          dust.splice(i, 1);
          continue;
        }
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        const twinkle = 0.72 + 0.28 * Math.sin(p.life * 24 + p.twinkle);
        const alpha = Math.min(1, p.life * 1.35) * (0.25 + p.life * 0.75) * twinkle;
        const size = p.size * (0.5 + p.life * 0.7);
        ctx.globalAlpha = alpha;
        ctx.drawImage(p.sprite, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    // ---- Cursor elements ---------------------------------------------------
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -120, y: -120 });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.48, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.48, ease: "power3.out" });

    let visible = false;
    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.3, overwrite: "auto" });
    };
    const hide = () => {
      if (!visible) return;
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.25, overwrite: "auto" });
    };

    let lastX = null;
    let lastY = null;
    let lastSpawn = 0;

    const onMove = (event) => {
      const x = event.clientX;
      const y = event.clientY;
      dotX(x);
      dotY(y);
      ringX(x);
      ringY(y);
      show();

      const now = performance.now();
      const moved = lastX === null ? 999 : Math.hypot(x - lastX, y - lastY);
      if (moved > 2.5 && now - lastSpawn > 26 + Math.random() * 22) {
        const count = moved > 28 ? 2 : 1;
        spawnDust(x, y, count);
        lastSpawn = now;
        lastX = x;
        lastY = y;
      }
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, select, textarea, label, [data-cursor='hover'], .magnetic"
      );
      ring.classList.toggle("is-hover", Boolean(interactive));
      dot.classList.toggle("is-hover", Boolean(interactive));
    };

    const onDown = (event) => {
      ring.classList.add("is-down");
      if (visible) spawnDust(event.clientX, event.clientY, 9, true);
    };
    const onUp = () => ring.classList.remove("is-down");

    const onLeave = () => hide();
    const onEnter = () => show();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    gsap.ticker.add(renderDust);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      gsap.ticker.remove(renderDust);
      gsap.killTweensOf([dot, ring]);
      html.classList.remove("has-custom-cursor");
      sprites.clear();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="cursor-dust pointer-events-none fixed inset-0 z-[190] h-full w-full"
      />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring opacity-0">
        <span className="cursor-ring-dot" />
      </div>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot opacity-0" />
    </>
  );
}
