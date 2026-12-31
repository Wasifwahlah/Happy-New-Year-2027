"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Download, LoaderCircle, MessageCircle, Sparkles } from "lucide-react";
import { CARD_HEIGHT, CARD_WIDTH, renderCelebrationCard } from "@/lib/cardRenderer";
import { CARD_THEMES, PAKISTAN_CITIES } from "@/lib/data";
import { cueCrackle, launchSky } from "@/lib/celebrate";

const THEME_FIREWORKS = {
  emerald: ["#D8B56A", "#F5E8C2", "#FFFFFF", "#A9C0D5"],
  midnight: ["#F2D58B", "#FFFFFF", "#9AD8FF", "#F7E3A1"],
  ivory: ["#1D4F78", "#B9914B", "#1D4F78", "#D7C696"],
};

function slugify(value) {
  const slug = String(value || "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .slice(0, 40);
  return slug || "Celebration";
}

export default function GreetingCard() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [themeId, setThemeId] = useState(CARD_THEMES[0].id);
  const [fonts, setFonts] = useState(null);
  const [serial, setSerial] = useState("PK-2027-0000");
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState("");

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const probeDisplayRef = useRef(null);
  const probeSansRef = useRef(null);
  const probeMonoRef = useRef(null);
  const probeUrduRef = useRef(null);
  const downloadedTimer = useRef(0);
  const reduceRef = useRef(false);

  /* ---- Framer Motion 3D tilt ----------------------------------------- */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 170, damping: 20, mass: 0.55 });
  const springY = useSpring(tiltY, { stiffness: 170, damping: 20, mass: 0.55 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-13, 13]);

  /* ---- Resolve the actual loaded font families for the canvas -------- */
  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    const load = () => {
      if (cancelled) return;
      const read = (ref, fallback) => {
        const el = ref.current;
        if (!el) return fallback;
        const family = window.getComputedStyle(el).fontFamily;
        return family && family.trim() ? family : fallback;
      };
      setFonts({
        fontDisplay: read(probeDisplayRef, '"Syne", "Arial Black", sans-serif'),
        fontSans: read(probeSansRef, '"Plus Jakarta Sans", "Segoe UI", sans-serif'),
        fontMono: read(probeMonoRef, '"JetBrains Mono", Consolas, monospace'),
        fontUrdu: read(probeUrduRef, '"Noto Nastaliq Urdu", "Segoe UI", serif'),
      });
    };

    load();
    if (document.fonts?.ready) {
      document.fonts.ready.then(load).catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, []);

  /* ---- Paint the canvas (preview + export share the same pixels) ------ */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const result = renderCelebrationCard(canvas, {
      name,
      city,
      theme: themeId,
      fontDisplay: fonts?.fontDisplay,
      fontSans: fonts?.fontSans,
      fontMono: fonts?.fontMono,
      fontUrdu: fonts?.fontUrdu,
    });
    if (result?.serial) setSerial(result.serial);
  }, [name, city, themeId, fonts]);

  useEffect(() => {
    return () => window.clearTimeout(downloadedTimer.current);
  }, []);

  /* ---- Helpers -------------------------------------------------------- */
  const stagePointerMove = useCallback(
    (event) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      stage.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
      stage.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
      if (reduceRef.current) return;
      tiltX.set(nx - 0.5);
      tiltY.set(ny - 0.5);
    },
    [tiltX, tiltY]
  );

  const stagePointerLeave = useCallback(() => {
    const stage = stageRef.current;
    if (stage) {
      stage.style.setProperty("--gx", "50%");
      stage.style.setProperty("--gy", "30%");
    }
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const canvasToBlob = useCallback(
    () =>
      new Promise((resolve, reject) => {
        const canvas = canvasRef.current;
        if (!canvas) {
          reject(new Error("Canvas is not ready"));
          return;
        }
        if (typeof canvas.toBlob !== "function") {
          reject(new Error("PNG export is not supported"));
          return;
        }
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Could not encode PNG"));
        }, "image/png");
      }),
    []
  );

  const fireCardShow = useCallback(() => {
    const stage = stageRef.current;
    const rect = stage?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? Math.max(130, rect.top + rect.height * 0.32) : window.innerHeight * 0.4;
    launchSky({
      mode: "card",
      x,
      y,
      colors: THEME_FIREWORKS[themeId] || THEME_FIREWORKS.emerald,
    });
    cueCrackle(0.9);
  }, [themeId]);

  const cleanName = name.trim().replace(/\s+/g, " ");
  const cleanCity = city.trim().replace(/\s+/g, " ");
  const fileName = `Pakistan-New-Year-2027-${slugify(cleanName || "Celebration")}.png`;

  const handleDownload = useCallback(async () => {
    if (downloading) return;
    setError("");
    setDownloading(true);
    fireCardShow();
    try {
      const blob = await canvasToBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 3000);

      setDownloaded(true);
      window.clearTimeout(downloadedTimer.current);
      downloadedTimer.current = window.setTimeout(() => setDownloaded(false), 2800);
    } catch {
      setError("We couldn't build the PNG in this browser. Please try again or take a screenshot of the card.");
    } finally {
      setDownloading(false);
    }
  }, [canvasToBlob, downloading, fileName, fireCardShow]);

  const handleShare = useCallback(async () => {
    if (sharing) return;
    setError("");
    fireCardShow();

    const who = cleanName || "A Proud Pakistani";
    const where = cleanCity ? ` from ${cleanCity.charAt(0).toUpperCase()}${cleanCity.slice(1)}` : "";
    const shareText = `🇵🇰 Happy New Year 2027 from ${who}${where}! United in Joy, Celebrating Every Corner of Pakistan. #Pakistan2027 #HappyNewYear2027`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const canNativeShare =
      coarse && typeof navigator !== "undefined" && typeof navigator.share === "function";

    if (!canNativeShare) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      setSharing(true);
      const blob = await canvasToBlob();
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Happy New Year 2027 — Pakistan",
          text: shareText,
        });
      } else {
        await navigator.share({ title: "Happy New Year 2027 — Pakistan", text: shareText });
      }
    } catch (shareError) {
      if (shareError?.name !== "AbortError") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } finally {
      setSharing(false);
    }
  }, [canvasToBlob, cleanCity, cleanName, fileName, fireCardShow, sharing]);

  return (
    <section id="card" className="cardgen-section">
      <div className="cardgen-backdrop" aria-hidden="true" />

      <div className="cardgen-container">
        <div className="cardgen-grid">
          {/* ---------------- Controls ---------------- */}
          <div className="cardgen-copy">
            <p className="section-kicker">Your Official Greeting</p>
            <h2 className="cardgen-title display-title">
              Your 2027
              <span className="block gold-text">Pakistan Card</span>
            </h2>
            <p className="cardgen-lead">
              Turn your name into a keepsake. Type your details, pick a palette, then download a
              crisp 1600 × 1000 celebration pass or share it straight to WhatsApp — every card is
              rendered live and looks exactly like the preview.
            </p>

            <form className="cardgen-form" onSubmit={(event) => event.preventDefault()} noValidate>
              <div className="cardgen-field">
                <label className="cardgen-label" htmlFor="card-name">
                  Your Name <span className="cardgen-optional">on the pass</span>
                </label>
                <input
                  id="card-name"
                  className="cardgen-input"
                  type="text"
                  name="cardName"
                  placeholder="e.g. Wasif Wahlah"
                  autoComplete="name"
                  maxLength={30}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>

              <div className="cardgen-field">
                <label className="cardgen-label" htmlFor="card-city">
                  Your City <span className="cardgen-optional">optional</span>
                </label>
                <input
                  id="card-city"
                  className="cardgen-input"
                  type="text"
                  name="cardCity"
                  placeholder="e.g. Faisalabad"
                  list="card-cities"
                  maxLength={30}
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                />
                <datalist id="card-cities">
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <fieldset className="cardgen-fieldset">
                <legend className="cardgen-label">Choose a Palette</legend>
                <div className="cardgen-swatches" role="group" aria-label="Card theme">
                  {CARD_THEMES.map((theme) => {
                    const active = theme.id === themeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        className={`cardgen-swatch ${active ? "is-active" : ""}`}
                        aria-pressed={active}
                        onClick={() => setThemeId(theme.id)}
                      >
                        <span className="cardgen-swatch-colors" aria-hidden="true">
                          {theme.swatch.map((color) => (
                            <span key={color} className="cardgen-dot" style={{ backgroundColor: color }} />
                          ))}
                        </span>
                        <span className="cardgen-swatch-name">{theme.name}</span>
                        <span className="cardgen-swatch-check" aria-hidden="true">
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </form>

            <div className="cardgen-actions">
              <button
                type="button"
                className="btn-gold cardgen-btn magnetic !px-6 !py-3.5 text-sm"
                onClick={handleDownload}
                disabled={downloading}
              >
                {downloading ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : downloaded ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                {downloading ? "Preparing PNG…" : downloaded ? "Downloaded!" : "Download PNG"}
              </button>

              <button
                type="button"
                className="btn-whatsapp cardgen-btn magnetic !px-6 !py-3.5 text-sm"
                onClick={handleShare}
                disabled={sharing}
              >
                {sharing ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                )}
                {sharing ? "Opening…" : "Share on WhatsApp"}
              </button>

              <button type="button" className="cardgen-fire-btn magnetic" onClick={fireCardShow}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Fireworks
              </button>
            </div>

            <p className="cardgen-note">
              <Sparkles className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
              1600 × 1000 px PNG · 3 collectible palettes · serial number on every pass
            </p>
            {error && (
              <p className="cardgen-error" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* ---------------- Live canvas stage ---------------- */}
          <div
            className="cardgen-stage"
            ref={stageRef}
            onPointerMove={stagePointerMove}
            onPointerLeave={stagePointerLeave}
          >
            <div className="cardgen-halo" aria-hidden="true" />

            <div className="cardgen-chip cardgen-chip-left">
              <span className="cardgen-chip-dot" aria-hidden="true" />
              Official Pass · New Year 2027
            </div>
            <div className="cardgen-chip cardgen-chip-right">
              <span className="cardgen-chip-dot" aria-hidden="true" />
              <span className="font-mono">{serial}</span>
            </div>

            <motion.div
              className="cardgen-card"
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
            >
              <canvas
                ref={canvasRef}
                width={CARD_WIDTH}
                height={CARD_HEIGHT}
                className="cardgen-canvas"
                role="img"
                aria-label={`Happy New Year 2027 Pakistan greeting card${cleanName ? ` for ${cleanName}` : ""}`}
              />
              <div className="cardgen-glare" aria-hidden="true" />
              <div className="cardgen-edge" aria-hidden="true" />
            </motion.div>

            <p className="cardgen-caption font-mono">
              <span>Live preview</span>
              <span aria-hidden="true">·</span>
              <span>Hover to tilt</span>
              <span aria-hidden="true">·</span>
              <span>1600 × 1000</span>
            </p>
          </div>
        </div>

        {/* Hidden probes used to resolve the real loaded font-family strings */}
        <div className="font-probes" aria-hidden="true">
          <span ref={probeDisplayRef} className="font-display">
            Aa
          </span>
          <span ref={probeSansRef} className="font-body">
            Aa
          </span>
          <span ref={probeMonoRef} className="font-mono">
            Aa
          </span>
          <span ref={probeUrduRef} className="font-urdu" lang="ur" dir="rtl">
            پاکستان
          </span>
        </div>
      </div>
    </section>
  );
}
