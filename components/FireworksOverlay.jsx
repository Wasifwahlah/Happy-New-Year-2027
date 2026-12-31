"use client";

import { useEffect, useRef } from "react";
import { FireworksEngine } from "@/lib/fireworks";
import { FIREWORKS_EVENT, cueCrackle } from "@/lib/celebrate";

/**
 * Full-screen fireworks layer that responds to `pk-fireworks` events.
 * Modes:
 *   - "finale": a choreographed multi-stage show
 *   - "card": a tight celebratory burst anchored near the card
 *   - "celebrate" / "wish" (default): a fan of bursts plus two rockets
 * The engine only runs while a show is on screen, then shuts down cleanly.
 */
export default function FireworksOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    let lastCrackle = 0;
    let stopTimer = 0;
    let generation = 0;

    const engine = new FireworksEngine(canvas, {
      auto: false,
      maxParticles: mobile ? 760 : 1700,
      onExplode: () => {
        const now = performance.now();
        if (now - lastCrackle < 75) return;
        lastCrackle = now;
        cueCrackle(0.72);
      },
    });

    const armStop = (delay) => {
      window.clearTimeout(stopTimer);
      const myGeneration = ++generation;
      stopTimer = window.setTimeout(() => {
        if (myGeneration !== generation) return;
        if (engine.hasActivity()) {
          armStop(650);
          return;
        }
        engine.stop();
        engine.clear();
      }, delay);
    };

    const handleShow = (event) => {
      const detail = event?.detail || {};
      const mode = detail.mode || "wish";
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (mode === "finale") {
        engine.finale({ colors: detail.colors });
        armStop(9000);
        return;
      }

      if (mode === "card") {
        engine.celebrate({
          x: detail.x ?? w / 2,
          y: detail.y ?? h * 0.42,
          count: 6,
          stagger: 145,
          strength: 1.08,
          kinds: ["peony", "ring", "chrysanthemum", "willow", "peony", "ring"],
          colors: detail.colors,
          rockets: true,
          spread: Math.min(w * 0.18, 200),
        });
        armStop(5200);
        return;
      }

      // "celebrate", "wish" and any future mode: a tailored fan of fireworks.
      engine.celebrate({
        x: detail.x ?? w * 0.5,
        y: detail.y ?? h * 0.4,
        count: detail.count ?? 6,
        stagger: detail.stagger ?? 150,
        strength: detail.strength ?? 1.05,
        kinds: detail.kinds,
        colors: detail.colors,
        rockets: detail.rockets ?? true,
        spread: detail.spread,
      });
      // Two extra fly-by rockets for a fuller send-off.
      engine.schedule(130, () =>
        engine.launchRocket(w * 0.27, h * 0.26, { type: "chrysanthemum", strength: 1.04 })
      );
      engine.schedule(300, () =>
        engine.launchRocket(w * 0.73, h * 0.24, { type: "ring", strength: 1.04 })
      );
      armStop(5400);
    };

    window.addEventListener(FIREWORKS_EVENT, handleShow);

    return () => {
      generation++;
      window.clearTimeout(stopTimer);
      window.removeEventListener(FIREWORKS_EVENT, handleShow);
      engine.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[140] h-full w-full"
    />
  );
}
