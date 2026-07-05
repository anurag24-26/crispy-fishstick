import type { Metadata } from "next";
import "./globals.css";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "ReelScript AI";
const SITE_URL  = process.env.NEXT_PUBLIC_SITE_URL  || "https://reelscript.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "p8huiWZrD_0F7zx8cbdNwzX8s4t3QuVGjd6W0aXQD0U",
  },

  title: {
    default: `${SITE_NAME} — Free Reel Script & Instagram Caption Generator`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free AI-powered reel script generator and Instagram caption generator. Generate viral hooks, scripts, and captions for any niche in seconds.",
  keywords: [
    "reel script generator",
    "instagram caption generator",
    "reel script generator free",
    "instagram reels script",
    "caption generator for instagram",
    "reel ideas generator",
    "instagram content generator india",
    "ai caption generator",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Free Reel Script & Caption Generator`,
    description:
      "Generate viral reel scripts and Instagram captions instantly. Free AI tool for Indian creators.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Free Reel Script & Caption Generator`,
    description: "Generate viral reel scripts and Instagram captions instantly.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
