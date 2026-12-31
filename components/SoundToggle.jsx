"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { CRACKLE_EVENT } from "@/lib/celebrate";

/* D-major ambient palette */
const PAD_VOICES = [
  { freq: 73.42, type: "sine", gain: 0.5 },
  { freq: 110.0, type: "sine", gain: 0.42 },
  { freq: 146.83, type: "triangle", gain: 0.26 },
  { freq: 185.0, type: "triangle", gain: 0.2 },
  { freq: 220.0, type: "triangle", gain: 0.18 },
  { freq: 293.66, type: "sine", gain: 0.12 },
  { freq: 369.99, type: "sine", gain: 0.08 },
];

/* D major pentatonic-ish chime notes */
const CHIME_NOTES = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1479.98, 1760.0, 1174.66, 880.0];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Floating ambient soundscape, muted by default (browsers require a gesture
 * before audio can play). Once switched on it layers:
 *   - a slow-breathing D-major synth pad
 *   - soft bell chimes with a warm echo
 *   - airy night ambience
 *   - firework crackle bursts whenever `pk-crackle` is dispatched
 */
export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);
  const enabledRef = useRef(false);
  const audioRef = useRef(null); // { ctx, master, noise, chimeBus, masterLevel, padNodes... }
  const chimeTimerRef = useRef(0);
  const noteIndexRef = useRef(3);
  const suspendTimerRef = useRef(0);

  const playChime = useCallback((freq) => {
    const audio = audioRef.current;
    if (!audio || audio.ctx.state !== "running") return;
    const { ctx, chimeBus } = audio;
    const now = ctx.currentTime + 0.02;

    const soft = Math.random() > 0.72;
    const level = soft ? 0.07 : 0.13;

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;

    const shimmer = ctx.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = freq * 2.003;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (soft ? 1.9 : 2.8));

    const shimmerGain = ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(level * 0.28, now + 0.015);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    osc.connect(gain);
    shimmer.connect(shimmerGain);
    gain.connect(chimeBus);
    shimmerGain.connect(chimeBus);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + 3);
    shimmer.stop(now + 1.6);
  }, []);

  const scheduleChime = useCallback(
    function schedule() {
      window.clearTimeout(chimeTimerRef.current);
      const delay = 1700 + Math.random() * 2600;
      chimeTimerRef.current = window.setTimeout(() => {
        if (!enabledRef.current) return;
        if (!document.hidden) {
          // Wander gently up and down the scale.
          const step = Math.random() > 0.5 ? 1 : -1;
          let next = noteIndexRef.current + step * (1 + ((Math.random() * 2) | 0));
          if (next < 0) next = 1;
          if (next > CHIME_NOTES.length - 1) next = CHIME_NOTES.length - 2;
          noteIndexRef.current = next;
          playChime(CHIME_NOTES[next]);
          if (Math.random() > 0.6) {
            window.setTimeout(() => {
              if (enabledRef.current) {
                const second = CHIME_NOTES[(next + 1) % CHIME_NOTES.length];
                playChime(second);
              }
            }, 260);
          }
        }
        schedule();
      }, delay);
    },
    [playChime]
  );

  const playCrackle = useCallback((intensity = 0.8) => {
    const audio = audioRef.current;
    if (!audio || audio.ctx.state !== "running") return;
    const { ctx, master, noise } = audio;
    const now = ctx.currentTime + 0.01;

    const src = ctx.createBufferSource();
    src.buffer = noise;

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 1300 + Math.random() * 700;
    highpass.Q.value = 0.6;

    const gain = ctx.createGain();
    const peak = 0.16 * clamp(intensity, 0.2, 1.2);
    gain.gain.setValueAtTime(0.0001, now);

    const pops = 5;
    for (let i = 0; i < pops; i++) {
      const t = now + i * 0.052 + Math.random() * 0.012;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * (1 - i * 0.16)), t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);
    }

    src.connect(highpass);
    highpass.connect(gain);
    gain.connect(master);
    src.start(now, Math.random() * 1.2, 0.42);
  }, []);

  const buildAudio = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Shared warm low-pass bus
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 5200;
    tone.Q.value = 0.4;
    tone.connect(master);

    /* ---- Pad ---- */
    const padGain = ctx.createGain();
    padGain.gain.value = 0.06;
    padGain.connect(tone);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 900;
    padFilter.Q.value = 0.6;
    padFilter.connect(padGain);

    PAD_VOICES.forEach((voice, index) => {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;
      osc.detune.value = (index % 2 === 0 ? -1 : 1) * (2 + index * 0.8);
      const gain = ctx.createGain();
      gain.gain.value = voice.gain;
      osc.connect(gain);
      gain.connect(padFilter);
      osc.start();
    });

    // Slow filter sweep so the pad "breathes"
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start();

    /* ---- Shared noise buffer ---- */
    const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const channel = noise.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;

    /* ---- Night air ---- */
    const air = ctx.createBufferSource();
    air.buffer = noise;
    air.loop = true;
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = "bandpass";
    airFilter.frequency.value = 480;
    airFilter.Q.value = 0.45;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.022;
    air.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    air.start();

    /* ---- Chime bus with warm feedback echo ---- */
    const chimeBus = ctx.createGain();
    chimeBus.gain.value = 1;
    chimeBus.connect(tone);

    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.46;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 2600;
    chimeBus.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(tone);

    return { ctx, master, noise, chimeBus, tone };
  }, []);

  const toggle = useCallback(async () => {
    if (enabledRef.current) {
      // ---- Turn off ----
      enabledRef.current = false;
      setEnabled(false);
      window.clearTimeout(chimeTimerRef.current);
      window.clearTimeout(suspendTimerRef.current);
      const audio = audioRef.current;
      if (audio) {
        const t = audio.ctx.currentTime;
        audio.master.gain.cancelScheduledValues(t);
        audio.master.gain.setValueAtTime(audio.master.gain.value, t);
        audio.master.gain.linearRampToValueAtTime(0, t + 0.3);
        suspendTimerRef.current = window.setTimeout(() => {
          if (!enabledRef.current && audioRef.current?.ctx.state === "running") {
            audioRef.current.ctx.suspend().catch(() => {});
          }
        }, 380);
      }
      return;
    }

    // ---- Turn on ----
    try {
      if (!audioRef.current) {
        const built = buildAudio();
        if (!built) {
          setSupported(false);
          return;
        }
        audioRef.current = built;
      }
      const audio = audioRef.current;
      window.clearTimeout(suspendTimerRef.current);
      if (audio.ctx.state !== "running") await audio.ctx.resume();
      enabledRef.current = true;
      setEnabled(true);

      const t = audio.ctx.currentTime;
      audio.master.gain.cancelScheduledValues(t);
      audio.master.gain.setValueAtTime(Math.max(0.0001, audio.master.gain.value), t);
      audio.master.gain.linearRampToValueAtTime(0.85, t + 0.7);

      // A gentle opening chime, then the wandering melody.
      window.setTimeout(() => {
        if (enabledRef.current) playChime(CHIME_NOTES[noteIndexRef.current]);
      }, 320);
      scheduleChime();
    } catch {
      setSupported(false);
    }
  }, [buildAudio, playChime, scheduleChime]);

  // Crackle cues from fireworks (only audible while sound is on).
  useEffect(() => {
    const onCrackle = (event) => {
      if (!enabledRef.current) return;
      playCrackle(event?.detail?.intensity ?? 0.8);
    };
    window.addEventListener(CRACKLE_EVENT, onCrackle);
    return () => window.removeEventListener(CRACKLE_EVENT, onCrackle);
  }, [playCrackle]);

  // Pause the melody while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => {
      if (!enabledRef.current) return;
      if (document.hidden) {
        window.clearTimeout(chimeTimerRef.current);
      } else {
        scheduleChime();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [scheduleChime]);

  // Cleanup on unmount.
  useEffect(() => {
    return () => {
      window.clearTimeout(chimeTimerRef.current);
      window.clearTimeout(suspendTimerRef.current);
      const audio = audioRef.current;
      audioRef.current = null;
      if (audio) {
        try {
          audio.ctx.close();
        } catch {
          /* already closed */
        }
      }
    };
  }, []);

  return (
    <button
      type="button"
      className={`sound-toggle magnetic ${enabled ? "is-on" : ""}`}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn ambient celebration sound off" : "Turn ambient celebration sound on"}
      title={enabled ? "Sound on — click to mute" : supported ? "Click for ambient celebration sound" : "Audio is not supported in this browser"}
      disabled={!supported}
    >
      <span className="sound-toggle-icon" aria-hidden="true">
        {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </span>
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="sound-toggle-label">{enabled ? "Sound On" : "Sound Off"}</span>
    </button>
  );
}
