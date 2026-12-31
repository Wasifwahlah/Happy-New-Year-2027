import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RibbonTicker from "@/components/RibbonTicker";
import Journey from "@/components/Journey";
import Programme from "@/components/Programme";
import WishWall from "@/components/WishWall";
import GreetingCard from "@/components/GreetingCard";
import Footer from "@/components/Footer";
import SoundToggle from "@/components/SoundToggle";
import CustomCursor from "@/components/CustomCursor";
import FireworksOverlay from "@/components/FireworksOverlay";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Happy New Year 2027 — Celebrating All Pakistan",
  description:
    "An interactive New Year 2027 celebration for Pakistan: fireworks, a journey across six landmarks, a nation's wish wall and personalised greeting cards.",
  startDate: "2026-12-31T20:00:00+05:00",
  endDate: "2027-01-01T00:15:00+05:00",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "VirtualLocation",
    url: "https://pakistan-new-year-2027.vercel.app/",
  },
  organizer: {
    "@type": "Person",
    name: "Muhammad Wasif Wahlah",
    email: "wahlahfsd340@gmail.com",
    telephone: "03001551340",
  },
  inLanguage: ["en", "ur"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SmoothScroll />
      <Preloader />
      <CustomCursor />
      <Navbar />

      <main className="relative">
        <Hero />
        <RibbonTicker />
        <Journey />
        <Programme />
        <WishWall />
        <GreetingCard />
      </main>

      <Footer />
      <SoundToggle />
      <FireworksOverlay />
    </>
  );
}
