"use client";

import { Fragment, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

/** Midnight, 1 January 2027 in Pakistan Standard Time (UTC+05:00). */
export const NEW_YEAR_2027_PKT = Date.parse("2026-12-31T19:00:00.000Z");

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

function diffToParts(now) {
  const remaining = NEW_YEAR_2027_PKT - now;
  const arrived = remaining <= 0;
  const diff = Math.max(0, remaining);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds, arrived };
}

/**
 * Glassmorphic PKT countdown with flip digits and an animated border beam.
 * Once midnight passes it flips into a celebratory "2027 has arrived" state
 * while keeping the 00:00:00:00 digits on display.
 */
export default function Countdown({ className = "" }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const sync = () => setTime(diffToParts(Date.now()));
    sync();
    const id = window.setInterval(sync, 250);
    return () => window.clearInterval(id);
  }, []);

  const arrived = Boolean(time?.arrived);
  const parts = time ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <div
      className={`countdown-shell ${arrived ? "is-arrived" : ""} ${className}`.trim()}
      role="timer"
      aria-label="Countdown to New Year 2027 in Pakistan Standard Time"
    >
      <span className="countdown-beam" aria-hidden="true" />
      <div className="countdown-inner">
        <div className="countdown-topline">
          <span className="countdown-live">
            <span className="countdown-live-dot" aria-hidden="true" />
            Live · Pakistan Standard Time
          </span>
          <span className="countdown-zone">Asia/Karachi · UTC+05:00</span>
        </div>

        <div className="countdown-grid">
          {UNITS.map((unit, index) => {
            const padded = String(parts[unit.key]).padStart(2, "0");
            return (
              <Fragment key={unit.key}>
                {index > 0 && (
                  <span className="countdown-colon" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                )}
                <div className="countdown-cell">
                  <div className="countdown-number">
                    {padded.split("").map((digit, digitIndex) => (
                      <span
                        key={`${unit.key}-${digitIndex}-${digit}`}
                        className="countdown-roll"
                        aria-hidden="true"
                      >
                        <span className="countdown-roll-digit">{digit}</span>
                      </span>
                    ))}
                  </div>
                  <span className="countdown-label">{unit.label}</span>
                </div>
              </Fragment>
            );
          })}
        </div>

        <div className="countdown-foot">
          {arrived ? (
            <span className="countdown-arrived">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              2027 has arrived in Pakistan — Happy New Year!
            </span>
          ) : (
            <span className="countdown-hint">
              until <span className="text-[#F1DFAD]">01 January 2027</span>, midnight PKT
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
