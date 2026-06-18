import type { Metadata } from "next";
import { Manrope, Noto_Serif_SC, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig, siteUrl } from "@/data/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });
const notoSerifSc = Noto_Serif_SC({ subsets: ["latin"], variable: "--font-noto-serif-sc", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Westmont Chinese Chess Club | Learn, Play, and Compete",
    template: "%s | Westmont Chinese Chess Club"
  },
  description:
    "The official website of the Westmont High School Chinese Chess Club. Explore club events, resources, and weekly meetings in Room 20.",
  alternates: { canonical: "/" },
  icons: {
    icon: "/images/main-icon.jpg",
    apple: "/images/main-icon.jpg"
  },
  openGraph: {
    title: "Westmont Chinese Chess Club",
    description:
      "Explore club events, resources, and weekly meetings in Room 20.",
    url: siteUrl,
    siteName: siteConfig.name,
    images: [{ url: "/social-preview.svg", width: 1200, height: 630 }],
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteUrl,
    sameAs: Object.values(siteConfig.social)
  };

  return (
    <html lang="en" className={`${manrope.variable} ${sourceSerif.variable} ${notoSerifSc.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
