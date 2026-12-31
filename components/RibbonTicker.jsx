import { Sparkles } from "lucide-react";

const ITEMS = [
  { text: "HAPPY NEW YEAR 2027", style: "solid" },
  { text: "نیا سال مبارک ہو", style: "urdu" },
  { text: "UNITED IN JOY", style: "outline" },
  { text: "CELEBRATING EVERY CORNER OF PAKISTAN", style: "gold" },
  { text: "PAKISTAN ZINDABAD", style: "solid" },
  { text: "۲۷ · ۲۰۲۷", style: "urdu" },
  { text: "ONE NATION · ONE MIDNIGHT", style: "outline" },
  { text: "FROM KARACHI TO KHUNJERAB", style: "solid" },
];

function Group({ hidden = false }) {
  return (
    <div className="ribbon-group" aria-hidden={hidden ? "true" : undefined}>
      {ITEMS.map((item, index) => (
        <span key={`${item.text}-${index}`} className="ribbon-item">
          <span className={`ribbon-text ribbon-${item.style}`} lang={item.style === "urdu" ? "ur" : undefined} dir={item.style === "urdu" ? "rtl" : undefined}>
            {item.text}
          </span>
          <Sparkles className="ribbon-star" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Infinite emerald-and-gold ribbon that separates the hero from the journey. */
export default function RibbonTicker() {
  return (
    <section className="ribbon-band" aria-label="Happy New Year 2027 — Celebrating every corner of Pakistan">
      <div className="ribbon-track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
