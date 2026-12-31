/**
 * Lightweight HTML5 canvas fireworks engine shared by the hero sky and the
 * full-screen celebration overlay. Colours lean into the Pakistan palette:
 * emerald, white and champagne gold.
 */

export const FIREWORK_SCHEMES = [
  ["#D8B56A", "#F5E8C2", "#FFFFFF", "#FFE066"],
  ["#A9C0D5", "#A9C0D5", "#FFFFFF", "#D9FFE9"],
  ["#FFFFFF", "#D9FFE9", "#A9C0D5", "#D8B56A"],
  ["#7CFFB2", "#D8B56A", "#FFFFFF", "#A9C0D5"],
  ["#D8B56A", "#FFC14D", "#FFFFFF", "#F1DFAD"],
];

const TAU = Math.PI * 2;
const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export class FireworksEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.auto = options.auto !== false;
    this.initialDelay = options.initialDelay ?? 700;
    this.maxParticles = options.maxParticles ?? 1400;
    this.onExplode = typeof options.onExplode === "function" ? options.onExplode : null;

    this.running = false;
    this.destroyed = false;
    this.particles = [];
    this.rockets = [];
    this.queue = [];
    this.elapsed = 0;
    this.lastTs = 0;
    this.autoTimer = this.initialDelay;
    this.autoReset = options.autoReset ?? [620, 1350];

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this._raf = 0;

    this._tick = this._tick.bind(this);
    this._resize = this._resize.bind(this);

    this._resize();
    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(this._resize);
      this._ro.observe(canvas);
    }
    window.addEventListener("resize", this._resize);
  }

  _resize() {
    if (this.destroyed) return;
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.width && h === this.height && dpr === this.dpr) return;
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (this.destroyed || this.running) return;
    this.running = true;
    this.lastTs = 0;
    this._raf = requestAnimationFrame(this._tick);
  }

  stop() {
    this.running = false;
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  clear() {
    this.particles.length = 0;
    this.rockets.length = 0;
    this.queue.length = 0;
    const { ctx, canvas } = this;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  hasActivity() {
    return this.particles.length > 0 || this.rockets.length > 0 || this.queue.length > 0;
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stop();
    this.clear();
    if (this._ro) this._ro.disconnect();
    window.removeEventListener("resize", this._resize);
    this.onExplode = null;
  }

  /* ------------------------------------------------------------------ */
  /*  Particle creation                                                  */
  /* ------------------------------------------------------------------ */

  _spawn(x, y, config) {
    if (this.particles.length >= this.maxParticles) return;
    this.particles.push({
      x,
      y,
      px: x,
      py: y,
      vx: config.vx ?? 0,
      vy: config.vy ?? 0,
      life: 1,
      decay: config.decay ?? 0.014,
      gravity: config.gravity ?? 0.045,
      drag: config.drag ?? 0.975,
      size: config.size ?? 2,
      color: config.color ?? "#D8B56A",
      brightness: config.brightness ?? 1,
      twinkle: config.twinkle ?? 0,
    });
  }

  _glitter(x, y, colors, strength, count = 12) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * TAU;
      const speed = rand(0.5, 1.9) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.02,
        drag: 0.955,
        decay: rand(0.018, 0.03),
        size: rand(1.3, 2.4),
        color: pick(colors),
        brightness: 1,
        twinkle: rand(0, TAU),
      });
    }
  }

  _peony(x, y, colors, strength) {
    const count = Math.round(clamp(54 * strength, 26, 92));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU + rand(-0.09, 0.09);
      const speed = rand(2.5, 5.7) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + rand(-0.25, 0.25),
        gravity: 0.045,
        drag: 0.974,
        decay: rand(0.0105, 0.0155),
        size: rand(1.8, 2.7),
        color: Math.random() < 0.16 ? "#FFFFFF" : pick(colors),
        brightness: rand(0.85, 1),
        twinkle: Math.random() < 0.22 ? rand(0, TAU) : 0,
      });
    }
    this._glitter(x, y, colors, strength, 10);
  }

  _chrysanthemum(x, y, colors, strength) {
    const count = Math.round(clamp(78 * strength, 40, 120));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU + rand(-0.07, 0.07);
      const speed = rand(2.9, 6.5) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.055,
        drag: 0.972,
        decay: rand(0.0085, 0.0125),
        size: rand(2.0, 2.9),
        color: Math.random() < 0.12 ? "#FFFFFF" : pick(colors),
        brightness: rand(0.85, 1),
        twinkle: Math.random() < 0.28 ? rand(0, TAU) : 0,
      });
    }
    // Inner contrast ring
    const inner = 18;
    for (let i = 0; i < inner; i++) {
      const angle = (i / inner) * TAU;
      const speed = rand(1.25, 1.8) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.04,
        drag: 0.965,
        decay: rand(0.013, 0.018),
        size: 2.1,
        color: pick(["#FFFFFF", "#F5E8C2", ...colors]),
        brightness: 1,
      });
    }
  }

  _ring(x, y, colors, strength) {
    const count = 46;
    const tilt = rand(-0.55, 0.55);
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    const base = rand(4.3, 5.0) * strength;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU;
      const speed = base * rand(0.93, 1.06);
      const ux = Math.cos(angle) * speed;
      const uy = Math.sin(angle) * speed * 0.44;
      this._spawn(x, y, {
        vx: ux * cosT - uy * sinT,
        vy: ux * sinT + uy * cosT - 0.15,
        gravity: 0.032,
        drag: 0.966,
        decay: rand(0.012, 0.016),
        size: rand(2.1, 3),
        color: i % 3 === 0 ? "#FFFFFF" : pick(colors),
        brightness: rand(0.9, 1),
        twinkle: Math.random() < 0.2 ? rand(0, TAU) : 0,
      });
    }
    // Soft core
    const inner = 16;
    for (let i = 0; i < inner; i++) {
      const angle = (i / inner) * TAU + rand(-0.2, 0.2);
      const speed = rand(1.2, 2.1) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.04,
        drag: 0.96,
        decay: rand(0.016, 0.022),
        size: 1.9,
        color: pick(["#D8B56A", "#F5E8C2", "#FFFFFF"]),
      });
    }
    this._glitter(x, y, colors, strength, 8);
  }

  _willow(x, y, colors, strength) {
    const count = Math.round(clamp(60 * strength, 30, 96));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU + rand(-0.1, 0.1);
      const speed = rand(2.1, 4.6) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        gravity: 0.082,
        drag: 0.986,
        decay: rand(0.0062, 0.009),
        size: rand(1.9, 2.8),
        color: Math.random() < 0.2 ? "#FFFFFF" : pick(colors),
        brightness: rand(0.8, 1),
        twinkle: Math.random() < 0.3 ? rand(0, TAU) : 0,
      });
    }
    this._glitter(x, y, colors, strength, 10);
  }

  _crackle(x, y, colors, strength) {
    const count = Math.round(clamp(34 * strength, 18, 56));
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * TAU;
      const speed = rand(1.6, 4.1) * strength;
      this._spawn(x, y, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.04,
        drag: 0.965,
        decay: rand(0.02, 0.032),
        size: rand(2.1, 3),
        color: Math.random() < 0.3 ? "#FFFFFF" : pick(colors),
        brightness: 1,
        twinkle: rand(0, TAU),
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Public shows                                                       */
  /* ------------------------------------------------------------------ */

  burstAt(x, y, opts = {}) {
    if (this.destroyed) return;
    const type = opts.type ?? "peony";
    const strength = opts.strength ?? 1;
    const colors = opts.colors && opts.colors.length ? opts.colors : pick(FIREWORK_SCHEMES);
    const scale = this.width < 640 ? 0.82 : 1;
    const s = strength * scale;

    switch (type) {
      case "ring":
        this._ring(x, y, colors, s);
        break;
      case "willow":
        this._willow(x, y, colors, s);
        break;
      case "chrysanthemum":
        this._chrysanthemum(x, y, colors, s);
        break;
      case "crackle":
        this._crackle(x, y, colors, s);
        break;
      case "peony":
      default:
        this._peony(x, y, colors, s);
        break;
    }

    if (this.onExplode) this.onExplode({ type, x, y });
  }

  launchRocket(x, y, opts = {}) {
    if (this.destroyed) return;
    const targetX = clamp(x, this.width * 0.07, this.width * 0.93);
    const targetY = clamp(y, 48, this.height * 0.74);
    const startX = targetX + rand(-this.width * 0.055, this.width * 0.055);
    const startY = this.height + 8;
    const distance = Math.max(60, startY - targetY);
    const frames = clamp(distance / 12, 20, 70);
    const colors = opts.colors && opts.colors.length ? opts.colors : pick(FIREWORK_SCHEMES);

    this.rockets.push({
      x: startX,
      y: startY,
      px: startX,
      py: startY,
      vx: (targetX - startX) / frames,
      vy: -distance / frames,
      targetY,
      age: 0,
      frames,
      sparkAcc: 0,
      type: opts.type ?? "peony",
      strength: opts.strength ?? 1,
      colors,
    });
  }

  schedule(delay, fn) {
    if (this.destroyed) return;
    this.queue.push({ at: this.elapsed + Math.max(0, delay), fn });
  }

  celebrate(opts = {}) {
    if (this.destroyed) return;
    this.start();
    const cx = opts.x ?? this.width / 2;
    const cy = opts.y ?? this.height * 0.36;
    const count = Math.max(1, opts.count ?? 6);
    const stagger = opts.stagger ?? 150;
    const kinds =
      opts.kinds && opts.kinds.length
        ? opts.kinds
        : ["peony", "ring", "chrysanthemum", "willow", "peony", "ring"];
    const spreadX = opts.spread ?? Math.min(this.width * 0.2, 220);
    const spreadY = Math.min(this.height * 0.14, 110);
    const colors = opts.colors && opts.colors.length ? opts.colors : null;
    const strength = opts.strength ?? 1.05;

    for (let i = 0; i < count; i++) {
      const px = clamp(
        cx + (count === 1 ? 0 : rand(-spreadX, spreadX) * (i === 0 ? 0.22 : 1)),
        70,
        this.width - 70
      );
      const py = clamp(
        cy + (count === 1 ? 0 : rand(-spreadY, spreadY) * (i === 0 ? 0.18 : 1)),
        64,
        this.height * 0.64
      );
      const type = kinds[i % kinds.length];
      const scheme = colors || pick(FIREWORK_SCHEMES);
      this.schedule(i * stagger, () =>
        this.burstAt(px, py, { type, colors: scheme, strength })
      );
    }

    if (opts.rockets) {
      const rocketCount = Math.min(4, Math.max(2, Math.ceil(count / 3)));
      for (let i = 0; i < rocketCount; i++) {
        const px = clamp(cx + rand(-spreadX, spreadX) * 1.15, 80, this.width - 80);
        const py = clamp(cy + rand(-spreadY, spreadY) - 24, 64, this.height * 0.52);
        const type = kinds[(i + 1) % kinds.length];
        const scheme = colors || pick(FIREWORK_SCHEMES);
        this.schedule(i * 170, () =>
          this.launchRocket(px, py, { type, colors: scheme, strength: strength * 1.05 })
        );
      }
    }
  }

  finale(opts = {}) {
    if (this.destroyed) return;
    this.start();
    const w = this.width;
    const h = this.height;
    const palette = opts.colors && opts.colors.length ? opts.colors : null;

    // Opening volley of rockets
    const opening = [
      [0.14, 0.3, "peony"],
      [0.32, 0.2, "chrysanthemum"],
      [0.5, 0.14, "ring"],
      [0.68, 0.22, "chrysanthemum"],
      [0.86, 0.3, "peony"],
    ];
    opening.forEach(([fx, fy, type], i) => {
      this.schedule(i * 185, () =>
        this.launchRocket(w * fx, h * fy, {
          type,
          colors: palette || pick(FIREWORK_SCHEMES),
          strength: 1.12,
        })
      );
    });

    // Choreographed bursts across the whole sky
    const bursts = [
      [0, 0.24, 0.44, "peony"],
      [220, 0.12, 0.36, "ring"],
      [380, 0.78, 0.36, "willow"],
      [640, 0.5, 0.3, "chrysanthemum"],
      [820, 0.3, 0.4, "peony"],
      [980, 0.7, 0.38, "ring"],
      [1250, 0.2, 0.3, "willow"],
      [1350, 0.82, 0.3, "peony"],
      [1650, 0.35, 0.26, "chrysanthemum"],
      [1700, 0.65, 0.26, "chrysanthemum"],
      [1950, 0.5, 0.2, "ring"],
      [2150, 0.5, 0.34, "willow"],
    ];
    bursts.forEach(([time, fx, fy, type], i) => {
      const colors = palette
        ? i % 2 === 0
          ? palette
          : ["#FFFFFF", "#F5E8C2", "#D8B56A"]
        : FIREWORK_SCHEMES[i % FIREWORK_SCHEMES.length];
      this.schedule(time + rand(-50, 80), () =>
        this.burstAt(w * fx, h * fy, {
          type,
          colors,
          strength: type === "willow" ? 1.06 : 1.12,
        })
      );
    });

    // Closing fly-by rockets
    for (let i = 0; i < 4; i++) {
      this.schedule(2150 + i * 230, () =>
        this.launchRocket(rand(w * 0.1, w * 0.9), rand(h * 0.16, h * 0.36), {
          type: pick(["peony", "chrysanthemum", "ring"]),
          colors: palette || pick(FIREWORK_SCHEMES),
          strength: 1.1,
        })
      );
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Loop                                                               */
  /* ------------------------------------------------------------------ */

  _autoLaunch() {
    const type = pick(["peony", "chrysanthemum", "ring", "willow", "peony", "peony"]);
    const targetX = rand(this.width * 0.12, this.width * 0.88);
    const targetY = rand(this.height * 0.14, this.height * 0.42);
    this.launchRocket(targetX, targetY, {
      colors: pick(FIREWORK_SCHEMES),
      type,
      strength: rand(0.82, 1.06),
    });
  }

  _tick(ts) {
    if (!this.running || this.destroyed) return;
    if (!this.lastTs) this.lastTs = ts;
    let dt = ts - this.lastTs;
    this.lastTs = ts;
    if (dt > 55) dt = 55;
    if (dt < 0) dt = 0;
    const step = dt / 16.6667;
    this.elapsed += dt;

    // Scheduled show cues
    if (this.queue.length) {
      let due = null;
      let rest = null;
      for (const item of this.queue) {
        if (item.at <= this.elapsed) (due ||= []).push(item);
        else (rest ||= []).push(item);
      }
      if (due) {
        this.queue = rest || [];
        for (const item of due) {
          try {
            item.fn();
          } catch {
            // A failed cue should never stop the show.
          }
        }
      }
    }

    // Ambient launches
    if (this.auto) {
      this.autoTimer -= dt;
      if (this.autoTimer <= 0) {
        this._autoLaunch();
        this.autoTimer = rand(this.autoReset[0], this.autoReset[1]);
      }
    }

    // Rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.px = r.x;
      r.py = r.y;
      r.age += step;
      r.x += r.vx * step;
      r.y += r.vy * step;
      r.vy += 0.02 * step;

      r.sparkAcc += step;
      let guard = 0;
      while (r.sparkAcc >= 1.15 && guard < 4) {
        r.sparkAcc -= 1.15;
        guard++;
        this._spawn(r.x + rand(-1.8, 1.8), r.y + rand(0, 5), {
          vx: rand(-0.45, 0.45),
          vy: rand(0.45, 1.3),
          gravity: 0.035,
          drag: 0.955,
          decay: rand(0.032, 0.058),
          size: rand(1.3, 2.2),
          color: pick(["#D8B56A", "#F5E8C2", "#FFFFFF"]),
          brightness: 0.82,
        });
      }

      if (r.age >= r.frames) {
        this.rockets.splice(i, 1);
        this.burstAt(r.x, r.y, { type: r.type, colors: r.colors, strength: r.strength });
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.px = p.x;
      p.py = p.y;
      const dragStep = 1 - (1 - p.drag) * step;
      p.vx *= dragStep;
      p.vy = p.vy * dragStep + p.gravity * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.life -= p.decay * step;
      if (p.life <= 0 || p.y > this.height + 40 || p.x < -60 || p.x > this.width + 60) {
        // Swap-remove keeps the array dense without O(n) splicing.
        const last = this.particles.pop();
        if (i < this.particles.length && last) this.particles[i] = last;
      }
    }

    this._draw();
    if (this.running) this._raf = requestAnimationFrame(this._tick);
  }

  _draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    if (!ctx || !w || !h) return;

    // Softly erase the previous frame so particles leave glowing trails.
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    // Rockets
    for (const r of this.rockets) {
      ctx.globalAlpha = 0.32;
      ctx.strokeStyle = "#D8B56A";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(r.px, r.py);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = "#FFF6D5";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.px, r.py);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.4, 0, TAU);
      ctx.fill();
    }

    // Particles
    ctx.strokeStyle = "";
    for (const p of this.particles) {
      let alpha = Math.min(1, p.life * 2.2) * p.brightness;
      if (p.twinkle) {
        alpha *= 0.58 + 0.42 * Math.sin(this.elapsed * 0.028 + p.twinkle);
      }
      if (alpha <= 0.02) continue;
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      if (p.size > 1.8 && p.life > 0.35) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, TAU);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
}
