import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WheelScroll } from "@/components/layout/WheelScroll";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL } from "@/data/seo";

import "./globals.css";

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  weight: "400 800",
  variable: "--font-syne",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | ALYO",
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Mattéo Boyeau Courtin", url: SITE_URL }],
  creator: "ALYO",
  publisher: "ALYO",
  category: "Création de sites internet et communication",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f3cff",
  colorScheme: "light",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="fr"
      className={`${syne.variable} ${dmSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#main-content">
          Aller au contenu principal
        </a>
        <Header />
        <WheelScroll />
        <div className="site-content" id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
