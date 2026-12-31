"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CalendarDays, Clock, Flame, Quote, Rocket, Sparkles, Star } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { PROGRAMME } from "@/lib/data";
import { launchSky } from "@/lib/celebrate";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ------------------------------------------------------------------ */
/*  Pakistan Standard Time helpers (UTC+05:00, no DST)                 */
/* ------------------------------------------------------------------ */

const PKT_OFFSET_MS = 5 * 60 * 60 * 1000;
const DEC31_KEY = 20261231;
const JAN01_KEY = 20270101;

/** Convert "HH:MM" to minutes from midnight of 31 Dec; 00:00 becomes 1440 (the finale). */
function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  const mins = h * 60 + m;
  return mins === 0 ? 1440 : mins;
}

const EVENT_MINUTES = PROGRAMME.map((event) => toMinutes(event.time));

function pktNow(now) {
  const d = new Date(now + PKT_OFFSET_MS);
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth() + 1;
  const date = d.getUTCDate();
  const hours = d.getUTCHours();
  const minutes = d.getUTCMinutes();
  const seconds = d.getUTCSeconds();
  const pad = (v) => String(v).padStart(2, "0");
  return {
    dayKey: year * 10000 + month * 100 + date,
    minutes: hours * 60 + minutes,
    clock: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
  };
}

function computeSchedule(now) {
  const pkt = pktNow(now);
  const arrived = pkt.dayKey >= JAN01_KEY;
  let active = -1;

  if (arrived) {
    active = PROGRAMME.length - 1;
  } else if (pkt.dayKey === DEC31_KEY) {
    for (let i = 0; i < EVENT_MINUTES.length; i++) {
      if (EVENT_MINUTES[i] <= pkt.minutes) active = i;
    }
  }

  let status = "waiting";
  if (arrived) status = "arrived";
  else if (active >= 0) status = "live";

  return { arrived, active, status, clock: pkt.clock, dayKey: pkt.dayKey };
}

const FALLBACK = { arrived: false, active: -1, status: "waiting", clock: null, dayKey: 0 };

const STARS = Array.from({ length: 26 }, (_, i) => ({
  top: `${(i * 37 + 9) % 94}%`,
  left: `${(i * 61 + 5) % 96}%`,
  size: 1 + ((i * 7) % 3) * 0.7,
  delay: `${((i * 13) % 44) / 10}s`,
  opacity: 0.2 + ((i * 17) % 50) / 100,
}));

const STATS = [
  { value: "240M+", label: "Pakistanis celebrating as one", icon: Sparkles },
  { value: "06", label: "Iconic landmarks illuminated", icon: Star },
  { value: "01", label: "Nation, one heartbeat at midnight", icon: Flame },
  { value: "2027", label: "A brand new chapter begins", icon: Rocket },
];

export default function Programme() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const [schedule, setSchedule] = useState(null);

  /* ---- Live PKT schedule ticker -------------------------------------- */
  useEffect(() => {
    const tick = () => setSchedule(computeSchedule(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  /* ---- Measure the timeline rail so the fill line meets every node --- */
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const measure = () => {
      const cores = timeline.querySelectorAll(".prog-item .prog-node-core");
      if (!cores.length) return;
      const first = cores[0].getBoundingClientRect();
      const last = cores[cores.length - 1].getBoundingClientRect();
      const box = timeline.getBoundingClientRect();
      timeline.style.setProperty("--prog-line-top", `${Math.round(first.top + first.height / 2 - box.top)}px`);
      timeline.style.setProperty("--prog-line-bottom", `${Math.round(box.bottom - (last.top + last.height / 2))}px`);
    };

    measure();
    const raf = window.requestAnimationFrame(measure);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(timeline);
    window.addEventListener("resize", measure);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});

    return () => {
      window.cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* ---- Scroll reveals ------------------------------------------------ */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".prog-reveal", {
        y: 46,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 70%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  const state = schedule ?? FALLBACK;

  /* ---- Derived presentation values ----------------------------------- */
  const status = state.status;
  const activeEvent = state.active >= 0 ? PROGRAMME[state.active] : null;

  let liveText = "Live at 20:00 PKT · 31 December 2026";
  if (status === "arrived") liveText = "2027 has arrived · Happy New Year, Pakistan";
  else if (status === "live" && activeEvent) liveText = `Live now · ${activeEvent.title}`;
  else if (state.dayKey === DEC31_KEY) liveText = "Live from 20:00 PKT tonight · It's almost time";

  let fillPercent = 0;
  if (status === "arrived") fillPercent = 100;
  else if (state.active === 0) fillPercent = 5;
  else if (state.active > 0) fillPercent = (state.active / (PROGRAMME.length - 1)) * 100;

  return (
    <section id="night" ref={sectionRef} className="prog-section">
      <div className="prog-backdrop" aria-hidden="true" />
      <div className="prog-stars" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="prog-star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              "--star-opacity": star.opacity,
            }}
          />
        ))}
      </div>

      <div className="prog-container">
        {/* ---------------- Header ---------------- */}
        <header className="prog-head">
          <div className="prog-head-copy prog-reveal">
            <p className="section-kicker">The Night · 31 December 2026</p>
            <h2 className="prog-title display-title">
              One Midnight.
              <span className="block gold-text">One Pakistan.</span>
            </h2>
            <p className="prog-lead">
              A concise guide to Pakistan&apos;s New Year programme, with timings shown in Pakistan Standard Time.
            </p>
          </div>

          <div className="prog-live-wrap prog-reveal">
            <div className={`prog-live-pill prog-live-${status}`} aria-live="polite">
              <span className="prog-live-dot" aria-hidden="true" />
              <span className="prog-live-text">{liveText}</span>
            </div>
            <div className="prog-clock">
              <Clock className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
              <span className="prog-clock-label">Pakistan Standard Time</span>
              <span className="prog-clock-value font-mono" suppressHydrationWarning>
                {state.clock ?? "--:--:--"}
              </span>
            </div>
            <p className="prog-clock-zone font-mono">Asia/Karachi · UTC+05:00</p>
          </div>
        </header>

        {/* ---------------- Timeline + aside ---------------- */}
        <div className="prog-grid">
          <div className="prog-timeline" ref={timelineRef}>
            <div className="prog-rail" aria-hidden="true">
              <span className="prog-line">
                <span
                  className="prog-line-fill"
                  style={{ height: `${fillPercent}%` }}
                />
              </span>
            </div>

            <ol className="prog-list" aria-label="New Year 2027 programme in Pakistan Standard Time">
              {PROGRAMME.map((event, index) => {
                const isActive = state.active === index;
                const isDone = index < state.active;
                const isNext =
                  (state.active >= 0 && index === state.active + 1) ||
                  (state.active === -1 && index === 0);

                let stateClass = "is-upcoming";
                if (isActive) stateClass = state.arrived ? "is-active is-arrived" : "is-active";
                else if (isDone) stateClass = "is-done";
                else if (isNext) stateClass = "is-next";

                let tagLabel = "Upcoming";
                let tagClass = "prog-card-tag prog-card-tag-idle";
                if (isActive && state.arrived) {
                  tagLabel = "Arrived · Happy 2027";
                  tagClass = "prog-card-tag prog-card-tag-live";
                } else if (isActive) {
                  tagLabel = "Live now";
                  tagClass = "prog-card-tag prog-card-tag-live";
                } else if (isDone) {
                  tagLabel = "Completed";
                  tagClass = "prog-card-tag prog-card-tag-done";
                } else if (isNext) {
                  tagLabel = state.dayKey === DEC31_KEY && state.active === -1 ? "First tonight" : "Up next";
                  tagClass = "prog-card-tag prog-card-tag-next";
                }

                return (
                  <li key={event.time} className={`prog-item prog-reveal ${stateClass}`}>
                    <div className="prog-time">
                      <span className="prog-time-value font-mono">{event.time}</span>
                      <span className="prog-time-label font-mono">{event.label}</span>
                    </div>

                    <div className="prog-node" aria-hidden="true">
                      <span className="prog-node-core">
                        {isDone ? (
                          <svg viewBox="0 0 24 24" fill="none" className="h-2.5 w-2.5">
                            <path d="M5 12.5 10 17.5 19 7.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : null}
                      </span>
                    </div>

                    <div className="prog-card">
                      <div className="prog-card-head">
                        <h3 className="prog-card-title">{event.title}</h3>
                        <span className={tagClass}>
                          {isActive && <span className="prog-card-tag-dot" aria-hidden="true" />}
                          {tagLabel}
                        </span>
                      </div>
                      <p className="prog-card-urdu font-urdu" lang="ur" dir="rtl">
                        {event.urdu}
                      </p>
                      <p className="prog-card-desc">{event.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="prog-timeline-foot prog-reveal">
              <CalendarDays className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
              All timings are in Pakistan Standard Time (UTC+05:00) · 31 December 2026 to 1 January 2027
            </p>
          </div>

          <aside className="prog-aside" aria-label="Blessings and inspiration">
            <div className="prog-urdu-card prog-reveal">
              <div className="prog-urdu-glow" aria-hidden="true" />
              <span className="prog-urdu-label font-mono">A Prayer for the New Year</span>
              <p className="prog-urdu-text font-urdu" lang="ur" dir="rtl">
                نیا سال مبارک ہو پاکستان
              </p>
              <p className="prog-urdu-sub">
                &ldquo;Naya saal mubarak ho, Pakistan&rdquo; — may 2027 bring peace, prosperity and
                joy to every home in the land.
              </p>
              <div className="prog-urdu-line" aria-hidden="true" />
              <p className="prog-urdu-sign font-mono">United in Joy · Celebrating Every Corner of Pakistan</p>
            </div>

            <figure className="prog-quote prog-reveal">
              <Quote className="prog-quote-mark" aria-hidden="true" />
              <blockquote className="prog-quote-text">
                Unity, Faith and Discipline.
              </blockquote>
              <figcaption className="prog-quote-meta">
                <span className="prog-quote-name">Quaid-e-Azam Muhammad Ali Jinnah</span>
                <span className="prog-quote-role font-mono">Founder of Pakistan</span>
              </figcaption>
            </figure>
          </aside>
        </div>

        {/* ---------------- Stats ---------------- */}
        <div className="prog-stats prog-reveal">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={value} className="prog-stat">
              <div className="prog-stat-top">
                <span className="prog-stat-value">{value}</span>
                <span className="prog-stat-icon" aria-hidden="true">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="prog-stat-label">{label}</p>
            </div>
          ))}
        </div>

        {/* ---------------- Finale CTA ---------------- */}
        <div className="prog-cta prog-reveal">
          <div className="prog-cta-copy">
            <p className="prog-cta-kicker font-mono">00:00 PKT · The sky is yours</p>
            <h3 className="prog-cta-title">
              Ready to <span className="gold-text">light up the sky?</span>
            </h3>
            <p className="prog-cta-text">
              Press the button to launch a full choreographed fireworks finale above the page —
              best enjoyed with the sound on.
            </p>
          </div>
          <div className="prog-cta-actions">
            <Magnetic strength={0.22}>
              <button
                type="button"
                className="btn-gold !px-7 !py-4 text-sm sm:!px-9"
                onClick={() => launchSky({ mode: "finale" })}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Light the Sky
              </button>
            </Magnetic>
            <a href="#wishes" className="btn-ghost !px-7 !py-4 text-sm sm:!px-8">
              See the Nation&apos;s Wishes
              <ArrowRight className="h-4 w-4 text-[#D8B56A]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
