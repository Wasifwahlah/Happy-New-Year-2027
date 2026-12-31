import { Syne, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

const SITE_URL = "https://pakistan-new-year-2027.vercel.app";
const TITLE = "Happy New Year 2027 | Celebrating All Pakistan";
const DESCRIPTION =
  "An official-feeling, ultra-modern New Year 2027 celebration for Pakistan — live PKT countdown, interactive fireworks, a journey across six landmarks, a nation's wish wall and a personalised greeting card. United in Joy, Celebrating Every Corner of Pakistan.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Pakistan New Year 2027",
  },
  description: DESCRIPTION,
  applicationName: "Pakistan New Year 2027",
  authors: [{ name: "Muhammad Wasif Wahlah", url: `mailto:wahlahfsd340@gmail.com` }],
  creator: "Muhammad Wasif Wahlah",
  publisher: "Muhammad Wasif Wahlah",
  category: "Celebration",
  keywords: [
    "Happy New Year 2027 Pakistan",
    "Pakistan New Year 2027",
    "Naya Saal Mubarak Pakistan",
    "Celebrating All Pakistan",
    "PKT countdown 2027",
    "Pakistan fireworks",
    "Pakistan greeting card 2027",
    "Muhammad Wasif Wahlah",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Happy New Year 2027 — Celebrating All Pakistan",
    description:
      "United in Joy, Celebrating Every Corner of Pakistan. Live PKT countdown, fireworks, wishes from every city and your own 2027 greeting pass.",
    url: "/",
    siteName: "Pakistan New Year 2027",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 2027 — Celebrating All Pakistan",
    description:
      "Live PKT countdown, interactive fireworks, a nation's wish wall and a personalised 2027 greeting card. United in Joy, Celebrating Every Corner of Pakistan.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "theme-color": "#08121F",
    author: "Muhammad Wasif Wahlah",
    "contact-email": "wahlahfsd340@gmail.com",
    "contact-phone": "03001551340",
  },
};

export const viewport = {
  themeColor: "#08121F",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable} ${nastaliq.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="font-body min-h-full bg-[#08121F] text-white antialiased loading">
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
