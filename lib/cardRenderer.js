/**
 * Canvas renderer for the personalised "Happy New Year 2027 — Pakistan"
 * celebration card. The same canvas is used for the live preview and for
 * the downloaded PNG, so what you see is exactly what you get.
 */

export const CARD_WIDTH = 1600;
export const CARD_HEIGHT = 1000;

const DEFAULT_FONTS = {
  display: '"Syne", "Arial Black", Impact, sans-serif',
  sans: '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif',
  mono: '"JetBrains Mono", "Consolas", monospace',
  urdu: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Segoe UI", serif',
};

const THEMES = {
  emerald: {
    dark: true,
    bg: ["#10243A", "#1D4F78", "#08121F"],
    glowA: "rgba(79, 138, 183, 0.30)",
    glowB: "rgba(216, 181, 106, 0.24)",
    primary: "#FFFFFF",
    accent: "#D8B56A",
    accentBright: "#FFE066",
    accentSoft: "#F5E8C2",
    muted: "rgba(255, 255, 255, 0.68)",
    faint: "rgba(255, 255, 255, 0.42)",
    line: "rgba(216, 181, 106, 0.38)",
    frame: "rgba(216, 181, 106, 0.42)",
    frameInner: "rgba(255, 255, 255, 0.10)",
    panel: "rgba(255, 255, 255, 0.07)",
    panelLine: "rgba(255, 255, 255, 0.16)",
    goldText: ["#F5E8C2", "#D8B56A", "#E0A90A", "#FFF0A8"],
    goldShadow: "rgba(216, 181, 106, 0.35)",
    fireworks: ["#D8B56A", "#F5E8C2", "#FFFFFF", "#A9C0D5"],
    skyline: "rgba(216, 181, 106, 0.09)",
    star: "rgba(255, 255, 255, 0.75)",
    urdu: "#F1DFAD",
    emblemTop: "#0A6B33",
    emblemBottom: "#012D13",
    stars: 60,
  },
  midnight: {
    dark: true,
    bg: ["#071330", "#0D2148", "#030817"],
    glowA: "rgba(40, 130, 190, 0.26)",
    glowB: "rgba(242, 213, 139, 0.24)",
    primary: "#FFFFFF",
    accent: "#F2D58B",
    accentBright: "#F7E3A1",
    accentSoft: "#FFF1C9",
    muted: "rgba(255, 255, 255, 0.68)",
    faint: "rgba(255, 255, 255, 0.42)",
    line: "rgba(242, 213, 139, 0.38)",
    frame: "rgba(242, 213, 139, 0.42)",
    frameInner: "rgba(255, 255, 255, 0.10)",
    panel: "rgba(255, 255, 255, 0.07)",
    panelLine: "rgba(255, 255, 255, 0.16)",
    goldText: ["#FFF6DC", "#F2D58B", "#C9A65B", "#FFF0C4"],
    goldShadow: "rgba(242, 213, 139, 0.32)",
    fireworks: ["#F2D58B", "#FFFFFF", "#9AD8FF", "#F7E3A1"],
    skyline: "rgba(242, 213, 139, 0.09)",
    star: "rgba(255, 255, 255, 0.8)",
    urdu: "#F7E3A1",
    emblemTop: "#14315F",
    emblemBottom: "#071330",
    stars: 80,
  },
  ivory: {
    dark: false,
    bg: ["#FCF8EF", "#F4E9D2", "#E8D5AE"],
    glowA: "rgba(29, 79, 120, 0.10)",
    glowB: "rgba(185, 145, 75, 0.16)",
    primary: "#0B2B1C",
    accent: "#9A6A10",
    accentBright: "#B9914B",
    accentSoft: "#7A5208",
    muted: "rgba(11, 43, 28, 0.72)",
    faint: "rgba(11, 43, 28, 0.46)",
    line: "rgba(11, 74, 42, 0.26)",
    frame: "rgba(154, 106, 16, 0.55)",
    frameInner: "rgba(11, 74, 42, 0.16)",
    panel: "rgba(11, 74, 42, 0.06)",
    panelLine: "rgba(11, 74, 42, 0.20)",
    goldText: ["#8A5A0A", "#B9914B", "#E2B23C", "#9A6A10"],
    goldShadow: "rgba(200, 150, 30, 0.0)",
    fireworks: ["#1D4F78", "#B9914B", "#1D4F78", "#D7C696"],
    skyline: "rgba(11, 74, 42, 0.08)",
    star: "rgba(11, 74, 42, 0.28)",
    urdu: "#1D4F78",
    emblemTop: "#0A6B33",
    emblemBottom: "#012D13",
    stars: 36,
  },
};

function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function makeRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Draw text with manual letter-spacing (works in every browser). */
function drawTracked(ctx, text, x, y, tracking, align = "left") {
  const chars = Array.from(text);
  let total = 0;
  for (const ch of chars) total += ctx.measureText(ch).width;
  total += tracking * Math.max(0, chars.length - 1);
  let cursor = x;
  if (align === "center") cursor = x - total / 2;
  else if (align === "right") cursor = x - total;
  const previousAlign = ctx.textAlign;
  ctx.textAlign = "left";
  for (const ch of chars) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + tracking;
  }
  ctx.textAlign = previousAlign;
  return total;
}

function fitFontSize(ctx, text, { weight, family, maxWidth, maxSize, minSize, step = 4 }) {
  let size = maxSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= step;
  }
  ctx.font = `${weight} ${size}px ${family}`;
  return size;
}

function goldGradient(ctx, yTop, yBottom) {
  const gradient = ctx.createLinearGradient(0, yTop, 0, yBottom);
  gradient.addColorStop(0, THEME_CACHE.gold[0]);
  gradient.addColorStop(0.38, THEME_CACHE.gold[1]);
  gradient.addColorStop(0.68, THEME_CACHE.gold[2]);
  gradient.addColorStop(1, THEME_CACHE.gold[3]);
  return gradient;
}

// Small module-level bridge so goldGradient can stay a pure helper.
const THEME_CACHE = { gold: THEMES.emerald.goldText };

function drawStar(ctx, cx, cy, outer, inner, rotation = 0) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + rotation + (i * Math.PI) / 5;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawSparkle(ctx, cx, cy, size, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.quadraticCurveTo(cx + size * 0.14, cy - size * 0.14, cx + size, cy);
  ctx.quadraticCurveTo(cx + size * 0.14, cy + size * 0.14, cx, cy + size);
  ctx.quadraticCurveTo(cx - size * 0.14, cy + size * 0.14, cx - size, cy);
  ctx.quadraticCurveTo(cx - size * 0.14, cy - size * 0.14, cx, cy - size);
  ctx.fill();
  ctx.restore();
}

function drawEmblem(ctx, cx, cy, r, t) {
  ctx.save();
  // Disc
  const disc = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  disc.addColorStop(0, t.emblemTop);
  disc.addColorStop(1, t.emblemBottom);
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = t.accent;
  ctx.stroke();

  // Crescent (gold disc with an offset cut-out)
  ctx.fillStyle = t.accent;
  ctx.beginPath();
  ctx.arc(cx - r * 0.1, cy, r * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = t.emblemBottom;
  ctx.beginPath();
  ctx.arc(cx + r * 0.08, cy - r * 0.08, r * 0.44, 0, Math.PI * 2);
  ctx.fill();

  // Star
  ctx.fillStyle = t.accentBright;
  drawStar(ctx, cx + r * 0.3, cy - r * 0.24, r * 0.24, r * 0.1, 0.35);
  ctx.fill();
  ctx.restore();
}

function drawFirework(ctx, x, y, radius, colors, rays, alpha) {
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2 + (i % 2) * 0.05;
    const wobble = 0.72 + (((i * 37) % 11) / 11) * 0.34;
    const inner = radius * 0.16;
    const outer = radius * wobble;
    const color = colors[i % colors.length];
    ctx.globalAlpha = alpha * (0.42 + ((i * 13) % 7) / 16);
    ctx.strokeStyle = color;
    ctx.lineWidth = i % 3 === 0 ? 3.4 : 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
    ctx.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
    ctx.stroke();

    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * (outer + 9), y + Math.sin(angle) * (outer + 9), 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = alpha * 0.9;
  ctx.fillStyle = colors[0];
  ctx.beginPath();
  ctx.arc(x, y, Math.max(3, radius * 0.045), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSkyline(ctx, fromX, toX, baseY, color, seed) {
  const rnd = makeRandom(seed);
  ctx.save();
  ctx.fillStyle = color;
  let x = fromX;
  while (x < toX) {
    const w = 28 + rnd() * 46;
    const h = 34 + rnd() * 86;
    const kind = rnd();
    if (x + w > toX) break;
    if (kind < 0.16) {
      const cx = x + w / 2;
      ctx.fillRect(cx - 3.5, baseY - h - 50, 7, h + 50);
      ctx.beginPath();
      ctx.arc(cx, baseY - h - 50, 8, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(cx - 1, baseY - h - 70, 2, 16);
    } else if (kind < 0.36) {
      ctx.fillRect(x, baseY - h, w, h);
      ctx.beginPath();
      ctx.ellipse(x + w / 2, baseY - h, w * 0.38, w * 0.34, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(x + w / 2 - 1, baseY - h - w * 0.34 - 12, 2, 14);
    } else if (kind < 0.5) {
      // Tapered minaret-like tower
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x + w * 0.18, baseY - h);
      ctx.lineTo(x + w * 0.82, baseY - h);
      ctx.lineTo(x + w, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + w / 2, baseY - h, w * 0.22, w * 0.26, 0, Math.PI, 0);
      ctx.fill();
    } else {
      ctx.fillRect(x, baseY - h, w, h);
      ctx.fillRect(x + w * 0.28, baseY - h - 12, w * 0.44, 12);
      ctx.fillRect(x + w * 0.47, baseY - h - 28, 2.5, 18);
    }
    x += w + 5 + rnd() * 12;
  }
  ctx.restore();
}

function serialFor(name, city) {
  const seed = `${name}|${city}`.toUpperCase();
  let hash = 2027;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return `PK-2027-${String(hash % 10000).padStart(4, "0")}`;
}

export function renderCelebrationCard(canvas, options = {}) {
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const W = CARD_WIDTH;
  const H = CARD_HEIGHT;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  const t = THEMES[options.theme] || THEMES.emerald;
  THEME_CACHE.gold = t.goldText;

  const fonts = {
    display: options.fontDisplay || DEFAULT_FONTS.display,
    sans: options.fontSans || DEFAULT_FONTS.sans,
    mono: options.fontMono || DEFAULT_FONTS.mono,
    urdu: options.fontUrdu || DEFAULT_FONTS.urdu,
  };

  const rawName = String(options.name ?? "").trim().replace(/\s+/g, " ");
  const displayName = (rawName || "YOUR NAME HERE").toUpperCase().slice(0, 30);
  const city = String(options.city ?? "").trim().slice(0, 30);
  const serial = serialFor(rawName, city);
  const rnd = makeRandom(20261231);

  ctx.save();
  ctx.clearRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";

  /* ---------------- Background ---------------- */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, t.bg[0]);
  bg.addColorStop(0.55, t.bg[1]);
  bg.addColorStop(1, t.bg[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Coloured atmospheric glows
  let glow = ctx.createRadialGradient(240, 120, 0, 240, 120, 720);
  glow.addColorStop(0, t.glowA);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  glow = ctx.createRadialGradient(1420, 420, 0, 1420, 420, 760);
  glow.addColorStop(0, t.glowB);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  glow = ctx.createRadialGradient(560, 980, 0, 560, 980, 680);
  glow.addColorStop(0, t.dark ? "rgba(1, 65, 28, 0.55)" : "rgba(11, 74, 42, 0.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Faint dotted pattern
  ctx.save();
  ctx.fillStyle = t.dark ? "rgba(255,255,255,0.05)" : "rgba(11,74,42,0.06)";
  for (let y = 80; y < H - 60; y += 46) {
    for (let x = 80; x < W - 60; x += 46) {
      ctx.beginPath();
      ctx.arc(x, y, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Stars
  ctx.save();
  for (let i = 0; i < t.stars; i++) {
    const x = 80 + rnd() * (W - 160);
    const y = 80 + rnd() * 470;
    const r = 1 + rnd() * 2.6;
    ctx.globalAlpha = 0.25 + rnd() * 0.65;
    ctx.fillStyle = i % 6 === 0 ? t.accent : t.star;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Fireworks (behind typography)
  const fwAlpha = t.dark ? 0.62 : 0.34;
  drawFirework(ctx, 1090, 205, 168, t.fireworks, 22, fwAlpha);
  drawFirework(ctx, 1395, 505, 128, [t.fireworks[2], t.fireworks[0], t.fireworks[1]], 18, fwAlpha * 0.8);
  drawFirework(ctx, 690, 140, 118, [t.fireworks[3], t.fireworks[1], t.fireworks[2]], 16, fwAlpha * 0.72);
  drawFirework(ctx, 300, 470, 96, [t.fireworks[1], t.fireworks[0]], 14, fwAlpha * 0.45);

  // Bottom skyline silhouette
  drawSkyline(ctx, 60, W - 60, H - 46, t.skyline, 2027);

  // Sparkles
  drawSparkle(ctx, 878, 122, 16, t.accent, 0.85);
  drawSparkle(ctx, 1286, 344, 12, t.accentBright, 0.8);
  drawSparkle(ctx, 1478, 118, 18, t.accent, 0.8);
  drawSparkle(ctx, 104, 470, 12, t.accent, 0.7);

  /* ---------------- Frame ---------------- */
  ctx.save();
  roundedRect(ctx, 42, 42, W - 84, H - 84, 36);
  ctx.strokeStyle = t.frame;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  roundedRect(ctx, 58, 58, W - 116, H - 116, 26);
  ctx.strokeStyle = t.frameInner;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  /* ---------------- Top bar ---------------- */
  drawEmblem(ctx, 108, 118, 34, t);

  ctx.fillStyle = t.primary;
  ctx.font = `800 32px ${fonts.display}`;
  ctx.textAlign = "left";
  ctx.fillText("PAKISTAN", 158, 112);

  ctx.fillStyle = t.accent;
  ctx.font = `700 14px ${fonts.mono}`;
  drawTracked(ctx, "NEW YEAR 2027 · OFFICIAL CELEBRATION", 159, 140, 3.2, "left");

  ctx.textAlign = "right";
  ctx.fillStyle = t.accent;
  ctx.font = `700 15px ${fonts.mono}`;
  drawTracked(ctx, "31 · 12 · 2026  →  01 · 01 · 2027", W - 112, 112, 2.6, "right");
  ctx.fillStyle = t.faint;
  ctx.font = `500 13px ${fonts.mono}`;
  drawTracked(ctx, "ASIA / KARACHI · PKT · UTC +05:00", W - 112, 140, 2.8, "right");

  // Hairline under top bar
  ctx.save();
  const topLine = ctx.createLinearGradient(100, 0, W - 100, 0);
  topLine.addColorStop(0, "rgba(0,0,0,0)");
  topLine.addColorStop(0.2, t.line);
  topLine.addColorStop(0.8, t.line);
  topLine.addColorStop(1, "rgba(0,0,0,0)");
  ctx.strokeStyle = topLine;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(100, 178);
  ctx.lineTo(W - 100, 178);
  ctx.stroke();
  ctx.restore();

  /* ---------------- Giant 2027 ---------------- */
  ctx.save();
  ctx.textAlign = "right";
  ctx.font = `800 252px ${fonts.display}`;
  const yearGradient = goldGradient(ctx, 120, 350);
  if (t.dark) {
    ctx.shadowColor = t.goldShadow;
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 8;
  }
  ctx.fillStyle = yearGradient;
  ctx.fillText("2027", W - 108, 352);
  ctx.restore();

  /* ---------------- Left hero block ---------------- */
  // Kicker
  ctx.save();
  ctx.fillStyle = t.accent;
  ctx.fillRect(118, 228, 58, 2.5);
  ctx.font = `700 19px ${fonts.mono}`;
  drawTracked(ctx, "HAPPY NEW YEAR 2027", 192, 235, 4.6, "left");
  ctx.restore();

  // "Presented by" label with names
  ctx.fillStyle = t.faint;
  ctx.font = `600 15px ${fonts.mono}`;
  drawTracked(ctx, "WITH LOVE, FROM", 120, 404, 4, "left");

  // Name
  ctx.save();
  ctx.textAlign = "left";
  const nameSize = fitFontSize(ctx, displayName, {
    weight: 800,
    family: fonts.display,
    maxWidth: 1320,
    maxSize: 152,
    minSize: 56,
    step: 4,
  });
  const baseline = 564;
  const measured = Math.min(1320, ctx.measureText(displayName).width);
  if (t.dark) {
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 6;
  }
  ctx.fillStyle = t.primary;
  ctx.fillText(displayName, 116, baseline);
  ctx.restore();
  // Small underline accent after the name
  ctx.fillStyle = t.accent;
  roundedRect(ctx, 120, baseline + 24, Math.min(210, 60 + measured * 0.12), 6, 3);
  ctx.fill();

  // City / tagline line
  ctx.save();
  ctx.fillStyle = t.accentBright;
  const cityLine = city
    ? `FROM ${city.toUpperCase()} · WITH LOVE FOR PAKISTAN`
    : "ONE HEART · EVERY CORNER OF PAKISTAN";
  let citySize = 22;
  ctx.font = `700 ${citySize}px ${fonts.mono}`;
  let cityTracking = 3.2;
  const cityMax = 1310;
  const trackedWidth = (text, tracking) =>
    Array.from(text).reduce((sum, ch) => sum + ctx.measureText(ch).width + tracking, -tracking);
  let cityW = trackedWidth(cityLine, cityTracking);
  while (cityW > cityMax && citySize > 14) {
    citySize -= 1;
    cityTracking = Math.max(1.6, cityTracking - 0.12);
    ctx.font = `700 ${citySize}px ${fonts.mono}`;
    cityW = trackedWidth(cityLine, cityTracking);
  }
  drawTracked(ctx, cityLine, 121, 654, cityTracking, "left");
  ctx.restore();

  // Message
  ctx.save();
  ctx.fillStyle = t.muted;
  ctx.font = `500 27px ${fonts.sans}`;
  ctx.textAlign = "left";
  const messageLines = [
    "Wishing you a year of peace, joy and golden moments —",
    "may 2027 shine bright for you and for Pakistan.",
  ];
  let messageSize = 27;
  while (messageSize > 18) {
    ctx.font = `500 ${messageSize}px ${fonts.sans}`;
    const widest = Math.max(...messageLines.map((line) => ctx.measureText(line).width));
    if (widest <= 1260) break;
    messageSize -= 1;
  }
  ctx.fillText(messageLines[0], 120, 724);
  ctx.fillText(messageLines[1], 120, 724 + messageSize + 14);
  ctx.restore();

  /* ---------------- Perforation ---------------- */
  ctx.save();
  ctx.strokeStyle = t.line;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(92, 832);
  ctx.lineTo(W - 92, 832);
  ctx.stroke();
  ctx.setLineDash([]);
  // Ticket notches
  ctx.fillStyle = t.bg[2];
  ctx.beginPath();
  ctx.arc(42, 832, 17, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W - 42, 832, 17, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();
  ctx.strokeStyle = t.frame;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(42, 832, 17, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W - 42, 832, 17, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.stroke();
  ctx.restore();

  /* ---------------- Bottom bar ---------------- */
  ctx.save();
  ctx.textAlign = "left";
  ctx.fillStyle = t.accent;
  ctx.font = `700 16px ${fonts.mono}`;
  drawTracked(ctx, "ADMIT ONE · CELEBRATION PASS 2027", 120, 886, 3.4, "left");
  ctx.fillStyle = t.faint;
  ctx.font = `500 15px ${fonts.mono}`;
  drawTracked(ctx, `PASS NO. ${serial}`, 120, 920, 3.2, "left");
  ctx.restore();

  ctx.save();
  ctx.textAlign = "left";
  ctx.fillStyle = t.faint;
  ctx.font = `600 13px ${fonts.mono}`;
  drawTracked(ctx, "UNITED IN JOY · CELEBRATING EVERY CORNER OF PAKISTAN", 120, 950, 2.4, "left");
  ctx.restore();

  // Urdu blessing (bottom right)
  ctx.save();
  ctx.textAlign = "right";
  ctx.fillStyle = t.urdu;
  fitFontSize(ctx, "نیا سال مبارک ہو", {
    weight: 700,
    family: fonts.urdu,
    maxWidth: 560,
    maxSize: 46,
    minSize: 26,
    step: 2,
  });
  ctx.direction = "rtl";
  ctx.fillText("نیا سال مبارک ہو", W - 120, 902);
  ctx.restore();

  ctx.save();
  ctx.textAlign = "right";
  ctx.fillStyle = t.faint;
  ctx.font = `600 13px ${fonts.mono}`;
  drawTracked(ctx, "PAKISTAN ZINDABAD", W - 120, 950, 2.8, "right");
  ctx.restore();

  // Corner sparkles on the frame
  drawSparkle(ctx, W - 62, 62, 15, t.accent, 0.9);
  drawSparkle(ctx, 62, H - 62, 15, t.accent, 0.9);

  ctx.restore();
  return { serial, width: W, height: H };
}
