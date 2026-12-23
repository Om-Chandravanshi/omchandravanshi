import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Inter,
  IBM_Plex_Mono,
  Cormorant_Garamond,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider/MotionProvider";
import "./globals.scss";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://omchandrvanshisite.netlify.app"
  ),
  title: "Om Chandrvanshi — Full-Stack Developer, UI/UX Designer & Builder",
  icons: {
    icon: "/icon.svg",
  },
  description:
    "The Builder's Universe: Personal portfolio of Om Chandrvanshi — Full-Stack Developer, UI/UX Designer, Independent Product Builder, and Tech Educator (LearnCodingWithOm).",
  keywords: [
    "Om Chandrvanshi",
    "Om Chandravanshi",
    "Full-Stack Developer",
    "UI/UX Designer",
    "Independent Product Builder",
    "LearnCodingWithOm",
    "DevKit",
    "PlanZen",
    "OC StudyVault",
  ],
  authors: [{ name: "Om Chandrvanshi" }],
  openGraph: {
    title: "Om Chandrvanshi — The Builder's Universe",
    description:
      "Exploring the intersection of technology, creativity and intelligence. Turning curiosity into digital experiences.",
    type: "website",
    images: [
      {
        url: "/images/om-hero.jpg",
        width: 1200,
        height: 1500,
        alt: "Om Chandrvanshi — Full-Stack Developer & Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Om Chandrvanshi — The Builder's Universe",
    description:
      "Exploring the intersection of technology, creativity and intelligence. Turning curiosity into digital experiences.",
    images: ["/images/om-hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} ${cormorantGaramond.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
