"use client";

import { ArrowRight, ArrowUpRight, Heart, Mail, MapPin, Phone, Rocket, Sparkles, Star, Wand2 } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import Magnetic from "@/components/Magnetic";
import { PakistanFlag } from "@/lib/art";
import { launchSky } from "@/lib/celebrate";

const OWNER = {
  name: "MUHAMMAD WASIF WAHLAH",
  email: "wahlahfsd340@gmail.com",
  phone: "03001551340",
  phoneHref: "tel:+923001551340",
};

const EXPLORE_LINKS = [
  { href: "#home", label: "Home", note: "Midnight countdown" },
  { href: "#journey", label: "Journey Across Pakistan", note: "Six iconic landmarks" },
  { href: "#night", label: "The Night", note: "Programme & live timeline" },
  { href: "#wishes", label: "Wish Wall", note: "Wishes from every city" },
  { href: "#card", label: "Greeting Card", note: "Create & share your pass" },
];

const HIGHLIGHT_ITEMS = [
  { icon: Rocket, label: "Interactive fireworks sky", note: "Tap the hero to launch your own bursts" },
  { icon: Star, label: "6 hand-drawn landmark scenes", note: "Lahore, Karachi, Islamabad, Hunza, Peshawar, Quetta" },
  { icon: Wand2, label: "Personalised 2027 greeting pass", note: "Three themes, PNG download in one click" },
  { icon: Sparkles, label: "Live wish wall", note: "Your wish joins the marquee instantly" },
];

const CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Peshawar",
  "Quetta",
  "Multan",
  "Faisalabad",
  "Sialkot",
  "Gilgit",
  "Skardu",
  "Hunza",
  "Gwadar",
];

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer-backdrop" aria-hidden="true" />
      <span className="footer-watermark" aria-hidden="true">
        2027
      </span>

      <div className="footer-top">
        {/* ---------------- Closing CTA ---------------- */}
        <div className="footer-cta">
          <div className="footer-cta-glow" aria-hidden="true" />
          <div className="footer-cta-inner">
            <p className="section-kicker">The Celebration Continues</p>
            <h2 className="footer-cta-title display-title">
              United in Joy,
              <span className="block gold-text">Forever Pakistan</span>
            </h2>
            <p className="footer-cta-text">
              Share the final moment of 2026 with family and friends across Pakistan.
            </p>
            <div className="footer-cta-actions">
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  className="btn-gold !px-6 !py-3.5 text-sm sm:!px-8"
                  onClick={() => launchSky({ mode: "finale" })}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Light the Sky
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a href="#card" className="btn-ghost !px-6 !py-3.5 text-sm sm:!px-8">
                  Create Your 2027 Pass
                  <ArrowUpRight className="h-4 w-4 text-[#D8B56A]" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
            <div className="footer-cta-cities" aria-label="Cities celebrating across Pakistan">
              {CITIES.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- Columns ---------------- */}
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-brand-link" aria-label="Pakistan New Year 2027 — back to top">
              <BrandMark className="h-12 w-12" id="footer" />
              <span className="footer-brand-text">
                <span className="footer-brand-name">
                  PAKISTAN <em>2027</em>
                </span>
                <span className="footer-brand-sub">New Year Celebration</span>
              </span>
            </a>
            <p className="footer-brand-desc">
              A polished interactive celebration for Pakistan and all its communities.
            </p>
            <div className="footer-brand-flag">
              <PakistanFlag className="h-6 w-9 rounded-[3px]" />
              <div>
                <p className="footer-brand-flag-title">Pakistan Zindabad</p>
                <p className="footer-brand-flag-sub font-mono">31 · 12 · 2026 → 01 · 01 · 2027</p>
              </div>
            </div>
            <p className="footer-brand-urdu font-urdu" lang="ur" dir="rtl">
              نیا سال مبارک ہو پاکستان
            </p>
          </div>

          <nav className="footer-col" aria-label="Explore">
            <p className="footer-col-title">Explore</p>
            <ul className="footer-links">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link">
                    <span className="footer-link-dot" aria-hidden="true" />
                    <span className="footer-link-text">
                      <span className="footer-link-label">{link.label}</span>
                      <span className="footer-link-note">{link.note}</span>
                    </span>
                    <ArrowRight className="footer-link-arrow h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-col-title">Inside the Experience</p>
            <ul className="footer-highlights">
              {HIGHLIGHT_ITEMS.map(({ icon: Icon, label, note }) => (
                <li key={label} className="footer-highlight">
                  <span className="footer-highlight-icon" aria-hidden="true">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="footer-highlight-label">{label}</span>
                    <span className="footer-highlight-note">{note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-owner-col">
            <p className="footer-col-title">Owned &amp; Crafted By</p>
            <div className="footer-owner-card">
              <div className="footer-owner-glow" aria-hidden="true" />
              <p className="footer-owner-kicker font-mono">Concept · Design · Development</p>
              <p className="footer-owner-name">{OWNER.name}</p>
              <p className="footer-owner-role">
                <Star className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
                Official Pakistan New Year 2027 Experience
              </p>

              <div className="footer-owner-divider" aria-hidden="true" />

              <a href={`mailto:${OWNER.email}`} className="footer-contact">
                <span className="footer-contact-icon" aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="footer-contact-text">
                  <span className="footer-contact-label">Email</span>
                  <span className="footer-contact-value">{OWNER.email}</span>
                </span>
              </a>
              <a href={OWNER.phoneHref} className="footer-contact">
                <span className="footer-contact-icon" aria-hidden="true">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="footer-contact-text">
                  <span className="footer-contact-label">Phone · WhatsApp</span>
                  <span className="footer-contact-value">{OWNER.phone}</span>
                </span>
              </a>

              <div className="footer-owner-foot">
                <MapPin className="h-3.5 w-3.5 text-[#D8B56A]" aria-hidden="true" />
                <span>Pakistan</span>
                <span className="footer-owner-sep" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono">EST. 2027</span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- Bottom bar ---------------- */}
        <div className="footer-bottom">
          <p className="footer-bottom-copy">
            © 2027 <span className="footer-bottom-strong">Pakistan New Year Celebration</span>. All
            rights reserved. Made with <Heart className="inline h-3.5 w-3.5 fill-[#D8B56A] text-[#D8B56A]" aria-hidden="true" /> for Pakistan.
          </p>
          <p className="footer-bottom-owner">
            Owned &amp; developed by <span className="footer-bottom-strong">{OWNER.name}</span>
          </p>
          <p className="footer-bottom-tag font-mono">United in Joy · Celebrating Every Corner of Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
