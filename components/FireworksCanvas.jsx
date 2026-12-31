"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { FireworksEngine } from "@/lib/fireworks";

/**
 * Canvas sky powered by the shared FireworksEngine.
 *
 * Props:
 *  - auto: run the ambient automatic show (default true)
 *  - initialDelay / autoReset / maxParticles: engine tuning
 *  - onExplode: callback when a firework detonates
 *  - welcome: launch a small welcome volley once the preloader finishes
 *
 * Ref API: { burst(x, y, opts), launch(x, y, opts), getEngine() }
 * Coordinates are relative to the canvas element.
 */
const FireworksCanvas = forwardRef(function FireworksCanvas(
  { className = "", auto = true, initialDelay = 700, maxParticles, onExplode, autoReset, welcome = true },
  ref
) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const optsRef = useRef({});
  optsRef.current = { auto, initialDelay, maxParticles, onExplode, autoReset, welcome };

  useImperativeHandle(
    ref,
    () => ({
      burst(x, y, opts = {}) {
        const engine = engineRef.current;
        if (!engine) return;
        engine.start();
        engine.burstAt(x, y, opts);
        armIdleStop(engine);
      },
      launch(x, y, opts = {}) {
        const engine = engineRef.current;
        if (!engine) return;
        engine.start();
        engine.launchRocket(x, y, opts);
        armIdleStop(engine);
      },
      getEngine() {
        return engineRef.current;
      },
      clear() {
        engineRef.current?.clear();
      },
    }),
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const initial = optsRef.current;

    const engine = new FireworksEngine(canvas, {
      auto: initial.auto !== false,
      initialDelay: (initial.initialDelay ?? 700) + (mobile ? 250 : 0),
      maxParticles: initial.maxParticles ?? (mobile ? 520 : 1250),
      autoReset: initial.autoReset,
      onExplode: (info) => optsRef.current.onExplode?.(info),
    });
    engineRef.current = engine;

    const allowAuto = initial.auto !== false && !reduce;
    let unlocked = html.dataset.preloader === "done";
    let visible = true;
    let welcomed = false;
    const timers = new Set();

    const later = (fn, delay) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, delay);
      timers.add(id);
      return id;
    };

    const sync = () => {
      if (!allowAuto) return;
      if (unlocked && visible && !document.hidden) engine.start();
      else engine.stop();
    };

    const scheduleWelcome = () => {
      if (welcomed || !initial.welcome || reduce) return;
      welcomed = true;
      const w = window.innerWidth;
      const h = window.innerHeight;
      engine.schedule(260, () =>
        engine.launchRocket(w * 0.2, h * 0.3, { type: "chrysanthemum", strength: 1.02 })
      );
      engine.schedule(560, () =>
        engine.launchRocket(w * 0.8, h * 0.27, { type: "ring", strength: 1.05 })
      );
      engine.schedule(880, () =>
        engine.launchRocket(w * 0.5, h * 0.22, { type: "peony", strength: 1.0 })
      );
    };

    const onDone = () => {
      unlocked = true;
      scheduleWelcome();
      sync();
    };

    window.addEventListener("pk-preloader-done", onDone);

    if (unlocked) {
      scheduleWelcome();
    }
    sync();

    // Pause the sky while the hero is scrolled out of view.
    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          sync();
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    const onVisibility = () => sync();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pk-preloader-done", onDone);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`.trim()}
      style={{ width: "100%", height: "100%" }}
      aria-hidden="true"
    />
  );
});

/** When the engine is not on auto-pilot (reduced motion / explicit shows), stop it once idle. */
function armIdleStop(engine) {
  if (!engine || engine.auto) return;
  if (engine._idleTimer) window.clearTimeout(engine._idleTimer);
  const check = () => {
    if (engine.destroyed) return;
    if (engine.hasActivity()) {
      engine._idleTimer = window.setTimeout(check, 650);
      return;
    }
    engine.stop();
    engine.clear();
    engine._idleTimer = 0;
  };
  engine._idleTimer = window.setTimeout(check, 900);
}

export default FireworksCanvas;
