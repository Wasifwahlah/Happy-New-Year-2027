"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import Magnetic from "@/components/Magnetic";

const LINKS = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#journey", label: "Journey", id: "journey" },
  { href: "#night", label: "The Night", id: "night" },
  { href: "#wishes", label: "Wishes", id: "wishes" },
  { href: "#card", label: "Card", id: "card" },
];

export default function Navbar() {
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Reveal the bar once the intro curtains have parted.
  useEffect(() => {
    let frame = 0;
    let listening = false;
    const onDone = () => setReady(true);

    if (document.documentElement.dataset.preloader === "done") {
      frame = window.requestAnimationFrame(onDone);
    } else {
      listening = true;
      window.addEventListener("pk-preloader-done", onDone, { once: true });
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (listening) window.removeEventListener("pk-preloader-done", onDone);
    };
  }, []);

  // Scroll progress + active section tracking (throttled with rAF).
  useEffect(() => {
    let ticking = false;

    const measure = () => {
      ticking = false;
      const doc = document.documentElement;
      const y = window.scrollY || doc.scrollTop || 0;
      const max = doc.scrollHeight - window.innerHeight;
      setScrolled(y > 28);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = "home";
      const line = window.innerHeight * 0.4;
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= line) current = link.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Pause smooth scrolling while the mobile menu is open.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("pk-menu", { detail: { open } }));
    if (open) {
      const onKey = (event) => {
        if (event.key === "Escape") setOpen(false);
      };
      const onResize = () => {
        if (window.innerWidth >= 768) setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("resize", onResize);
      };
    }
  }, [open]);

  // Make sure scrolling is released if the navbar unmounts with the menu open.
  useEffect(() => {
    return () => window.dispatchEvent(new CustomEvent("pk-menu", { detail: { open: false } }));
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <div
        className={`nav-backdrop ${open ? "is-open" : ""}`}
        aria-hidden="true"
        onClick={close}
      />

      <header
        className={`nav-root ${ready ? "is-ready" : ""} ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="nav-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>

        <div className="nav-shell">
          <a href="#home" className="nav-brand" aria-label="Pakistan New Year 2027 — home" onClick={close}>
            <BrandMark className="h-10 w-10" id="nav" />
            <span className="nav-brand-text">
              <span className="nav-brand-name">
                PAKISTAN <em>2027</em>
              </span>
              <span className="nav-brand-sub">New Year Celebration</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <Magnetic strength={0.18} className="hidden sm:inline-flex">
              <a href="#wishes" className="nav-cta" onClick={close}>
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Send a Wish
              </a>
            </Magnetic>
            <button
              type="button"
              className="nav-burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" className={`nav-mobile ${open ? "is-open" : ""}`}>
          <nav aria-label="Mobile" className="nav-mobile-links">
            {LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                className={`nav-mobile-link ${active === link.id ? "is-active" : ""}`}
              >
                <span className="nav-mobile-num">0{index + 1}</span>
                <span className="flex-1">{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D8B56A]" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a href="#wishes" onClick={close} tabIndex={open ? 0 : -1} className="btn-gold nav-mobile-cta !px-6 !py-3.5 text-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Send Your Wish to Pakistan
          </a>
          <p className="nav-mobile-foot" dir="rtl" lang="ur">
            نیا سال مبارک ہو
          </p>
        </div>
      </header>
    </>
  );
}
