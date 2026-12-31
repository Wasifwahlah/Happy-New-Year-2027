"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Send, Sparkles, Star, Wand2 } from "lucide-react";
import { PAKISTAN_CITIES, SEED_WISHES, WISH_PROMPTS } from "@/lib/data";
import { launchSky } from "@/lib/celebrate";

const STORAGE_KEY = "pk-wishes-2027";
const PROFILE_KEY = "pk-wish-profile-2027";
const MAX_WISH = 220;
const MAX_NAME = 28;
const MAX_OWN = 24;

function initialsOf(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "PK";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function WishCard({ wish, isNew }) {
  return (
    <article
      className={`wish-card ${wish.own ? "wish-card-own" : ""} ${isNew ? "wish-card-new" : ""}`}
      aria-label={`Wish by ${wish.name} from ${wish.city}`}
    >
      <span className="wish-card-glow" aria-hidden="true" />
      <div className="wish-card-top">
        <span className="wish-quote-mark" aria-hidden="true">
          &ldquo;
        </span>
        {wish.own ? (
          <span className="wish-tag wish-tag-own">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Your wish
          </span>
        ) : (
          <Star className="h-3.5 w-3.5 text-[#D8B56A]/60" aria-hidden="true" />
        )}
      </div>
      <p className="wish-text">{wish.text}</p>
      <div className="wish-meta">
        <div className="wish-author">
          <span className={`wish-avatar ${wish.own ? "is-own" : ""}`} aria-hidden="true">
            {initialsOf(wish.name)}
          </span>
          <div className="wish-author-text">
            <span className="wish-name">{wish.name}</span>
            <span className="wish-city">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {wish.city}, Pakistan
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({ items, reverse = false, duration, newId, label }) {
  return (
    <div className="wish-marquee" role="region" aria-label={label}>
      <div
        className={`wish-track ${reverse ? "wish-track-reverse" : ""}`}
        style={{ "--duration": `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="wish-group" aria-hidden={copy === 1 ? "true" : undefined}>
            {items.map((wish) => (
              <WishCard key={`${copy}-${wish.id}`} wish={wish} isNew={wish.id === newId} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WishWall() {
  const [ownWishes, setOwnWishes] = useState([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [wish, setWish] = useState("");
  const [errors, setErrors] = useState({});
  const [newId, setNewId] = useState(null);
  const [recent, setRecent] = useState(null);
  const [pulse, setPulse] = useState(false);
  const [inspireCount, setInspireCount] = useState(0);

  const pulseTimer = useRef(0);
  const newIdTimer = useRef(0);
  const nameRef = useRef(null);
  const cityRef = useRef(null);
  const wishRef = useRef(null);

  /* ---- Restore saved wishes + profile --------------------------------- */
  useEffect(() => {
    let cancelled = false;

    const restore = () => {
      if (cancelled) return;

      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const clean = parsed
              .filter((item) => item && typeof item.text === "string" && typeof item.name === "string")
              .slice(0, MAX_OWN)
              .map((item, index) => ({
                id: typeof item.id === "string" ? item.id : `own-restored-${index}`,
                name: String(item.name).slice(0, MAX_NAME),
                city: typeof item.city === "string" && item.city ? item.city : "Pakistan",
                text: String(item.text).slice(0, MAX_WISH),
                own: true,
              }));
            if (clean.length) {
              setOwnWishes(clean);
              setRecent(clean[0]);
            }
          }
        }
      } catch {
        /* storage unavailable — carry on with in-memory wishes */
      }

      try {
        const profileRaw = window.localStorage.getItem(PROFILE_KEY);
        if (profileRaw) {
          const profile = JSON.parse(profileRaw);
          if (profile && typeof profile.name === "string") setName(profile.name.slice(0, MAX_NAME));
          if (profile && typeof profile.city === "string") setCity(profile.city);
        }
      } catch {
        /* ignore */
      }
    };

    // Defer one tick so restored wishes hydrate after the first paint.
    const restoreTimer = window.setTimeout(restore, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(restoreTimer);
    };
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(pulseTimer.current);
      window.clearTimeout(newIdTimer.current);
    };
  }, []);

  const allWishes = useMemo(() => [...ownWishes, ...SEED_WISHES], [ownWishes]);

  const { rowA, rowB } = useMemo(() => {
    const a = [];
    const b = [];
    allWishes.forEach((item, index) => {
      if (index % 2 === 0) a.push(item);
      else b.push(item);
    });
    return { rowA: a, rowB: b };
  }, [allWishes]);

  const durationA = Math.max(42, rowA.length * 7.2);
  const durationB = Math.max(46, rowB.length * 7.8);

  const stats = useMemo(() => {
    const cities = new Set(allWishes.map((item) => item.city));
    return [
      { value: allWishes.length, label: "Wishes shared on the wall" },
      { value: cities.size, label: "Cities & towns represented" },
      { value: 1, label: "Nation united in hope" },
    ];
  }, [allWishes]);

  const triggerPulse = useCallback(() => {
    setPulse(false);
    window.clearTimeout(pulseTimer.current);
    window.requestAnimationFrame(() => {
      setPulse(true);
      pulseTimer.current = window.setTimeout(() => setPulse(false), 900);
    });
  }, []);

  const saveWishes = (list) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  };

  const handleNameChange = (event) => {
    setName(event.target.value);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const handleCityChange = (event) => {
    setCity(event.target.value);
    if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
  };

  const handleWishChange = (event) => {
    setWish(event.target.value.slice(0, MAX_WISH));
    if (errors.wish) setErrors((prev) => ({ ...prev, wish: undefined }));
  };

  const inspire = () => {
    const pool = WISH_PROMPTS.filter((prompt) => prompt !== wish);
    const next = pool[inspireCount % pool.length] || pool[0] || WISH_PROMPTS[0];
    setWish(next);
    setInspireCount((count) => count + 1);
    setErrors((prev) => ({ ...prev, wish: undefined }));
    triggerPulse();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanName = name.trim().replace(/\s+/g, " ");
    const cleanWish = wish.trim().replace(/\s+/g, " ");
    const nextErrors = {};

    if (cleanName.length < 2) nextErrors.name = "Please share your name (at least 2 letters).";
    else if (cleanName.length > MAX_NAME) nextErrors.name = `Please keep your name under ${MAX_NAME} characters.`;
    if (!city) nextErrors.city = "Please choose the city you are celebrating from.";
    if (cleanWish.length < 8) nextErrors.wish = "Write at least 8 characters straight from the heart.";
    else if (cleanWish.length > MAX_WISH) nextErrors.wish = `Please keep your wish under ${MAX_WISH} characters.`;

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.city) {
      cityRef.current?.focus();
      return;
    }
    if (nextErrors.wish) {
      wishRef.current?.focus();
      return;
    }

    const entry = {
      id: `own-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      city,
      text: cleanWish,
      own: true,
    };

    const nextOwn = [entry, ...ownWishes].slice(0, MAX_OWN);
    setOwnWishes(nextOwn);
    saveWishes(nextOwn);
    setRecent(entry);
    setNewId(entry.id);
    setWish("");
    triggerPulse();

    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: cleanName, city }));
    } catch {
      /* ignore */
    }

    // Celebrate: fireworks fan + crackle, and highlight the new card for a few seconds.
    window.clearTimeout(newIdTimer.current);
    newIdTimer.current = window.setTimeout(() => setNewId(null), 4500);

    if (typeof window !== "undefined") {
      launchSky({
        mode: "celebrate",
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.34,
        count: 6,
        rockets: true,
        kinds: ["peony", "ring", "chrysanthemum", "willow", "peony", "ring"],
      });
    }
  };

  const remaining = MAX_WISH - wish.length;
  const countIsLow = remaining <= 20;

  return (
    <section id="wishes" className="wish-section">
      <div className="wish-backdrop" aria-hidden="true" />

      <div className="wish-container">
        <header className="wish-head">
          <p className="section-kicker">The Wish Wall</p>
          <h2 className="wish-title display-title">
            Every Heart.
            <span className="block gold-text">One Wish.</span>
          </h2>
          <p className="wish-lead">
            Read wishes shared across Pakistan, then add your own to the wall.
          </p>
        </header>
      </div>

      {/* Dual-row infinite marquee */}
      <div className="wish-marquee-wrap">
        <MarqueeRow
          items={rowA}
          duration={durationA}
          newId={newId}
          label="Wishes from across Pakistan, row one"
        />
        <MarqueeRow
          items={rowB}
          reverse
          duration={durationB}
          newId={newId}
          label="Wishes from across Pakistan, row two"
        />
      </div>

      <div className="wish-container">
        <div className="wish-form-panel">
          <div className="wish-form-glow" aria-hidden="true" />

          <form className="wish-form" onSubmit={handleSubmit} noValidate aria-label="Send your wish for Pakistan">
            <div className="wish-form-head">
              <div>
                <p className="wish-form-kicker font-mono">Add your voice</p>
                <h3 className="wish-form-title">Leave your wish for Pakistan</h3>
              </div>
              <span className="wish-form-badge">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Free &amp; instant
              </span>
            </div>

            <div className="wish-form-grid">
              <div className={`wish-field ${errors.name ? "has-error" : ""}`}>
                <label className="wish-label" htmlFor="wish-name">
                  Your Name
                </label>
                <input
                  id="wish-name"
                  ref={nameRef}
                  className="wish-input"
                  type="text"
                  name="name"
                  placeholder="e.g. Ayesha Khan"
                  autoComplete="name"
                  maxLength={MAX_NAME}
                  value={name}
                  onChange={handleNameChange}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "wish-name-error" : undefined}
                />
                {errors.name && (
                  <p className="wish-error" id="wish-name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`wish-field ${errors.city ? "has-error" : ""}`}>
                <label className="wish-label" htmlFor="wish-city">
                  Your City
                </label>
                <div className="wish-select-wrap">
                  <select
                    id="wish-city"
                    ref={cityRef}
                    className={`wish-select ${city ? "" : "is-placeholder"}`}
                    name="city"
                    value={city}
                    onChange={handleCityChange}
                    aria-invalid={errors.city ? "true" : undefined}
                    aria-describedby={errors.city ? "wish-city-error" : undefined}
                  >
                    <option value="" disabled>
                      Select your city
                    </option>
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="wish-select-icon" aria-hidden="true" />
                </div>
                {errors.city && (
                  <p className="wish-error" id="wish-city-error" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>
            </div>

            <div className={`wish-field ${errors.wish ? "has-error" : ""}`}>
              <div className="wish-label-row">
                <label className="wish-label" htmlFor="wish-text">
                  Your Wish for Pakistan
                </label>
                <button type="button" className="wish-inspire" onClick={inspire}>
                  <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspire me
                </button>
              </div>
              <textarea
                id="wish-text"
                ref={wishRef}
                className={`wish-textarea ${pulse ? "wish-textarea-pulse" : ""}`}
                name="wish"
                rows={4}
                placeholder="Write your wish for Pakistan in 2027…"
                maxLength={MAX_WISH}
                value={wish}
                onChange={handleWishChange}
                aria-invalid={errors.wish ? "true" : undefined}
                aria-describedby={errors.wish ? "wish-text-error" : "wish-text-help"}
              />
              <div className="wish-help-row">
                <p className="wish-help" id="wish-text-help">
                  A few heartfelt lines go a long way — English, Urdu or Roman Urdu welcome.
                </p>
                <span className={`wish-count font-mono ${countIsLow ? "is-low" : ""}`}>
                  {wish.length}/{MAX_WISH}
                </span>
              </div>
              {errors.wish && (
                <p className="wish-error" id="wish-text-error" role="alert">
                  {errors.wish}
                </p>
              )}
            </div>

            <div className="wish-form-foot">
              <button type="submit" className="btn-gold wish-submit magnetic !px-7 !py-3.5 text-sm">
                <Send className="h-4 w-4" aria-hidden="true" />
                Launch My Wish
              </button>
              <span className="wish-form-note">
                <Star className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
                Launches fireworks &amp; saves to this browser
              </span>
            </div>
          </form>

          {recent && (
            <div className="wish-recent" role="status">
              <div className="wish-recent-glow" aria-hidden="true" />
              <span className="wish-recent-icon" aria-hidden="true">
                <Check className="h-4 w-4" />
              </span>
              <div className="wish-compact">
                <p className="wish-recent-title">Your wish is live on the wall!</p>
                <p className="wish-compact-text">&ldquo;{recent.text}&rdquo;</p>
                <div className="wish-compact-meta">
                  <span className={`wish-avatar wish-avatar-sm ${recent.own ? "is-own" : ""}`} aria-hidden="true">
                    {initialsOf(recent.name)}
                  </span>
                  <span className="wish-compact-author">
                    {recent.name} · {recent.city}, Pakistan
                  </span>
                  <span className="wish-recent-dot" aria-hidden="true" />
                  <span>Added just now</span>
                </div>
              </div>
            </div>
          )}

          <div className="wish-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="wish-stat">
                <span className="wish-stat-value">{stat.value}</span>
                <span className="wish-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
