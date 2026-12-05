import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { APP_STORE_ID, SITE_URL } from "./site";
import "./globals.css";
import "./chrome.css";

// The only typeface on the site. The width axis gives the condensed headline
// cut and the normal text cut from one file.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  // The headline lines never wrap, so a wide fallback face would spill out of
  // their column for a moment. Hold the text until the preloaded font is in.
  display: "block",
});

const title = "VIBE · Budapest's electronic nightlife on one map";
const description =
  "Every rave, every lineup, every ticket. VIBE maps Budapest's club nights, warehouse parties and festival days, with lineups, set times and your tickets in one app.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · VIBE" },
  description,
  applicationName: "VIBE",
  authors: [{ name: "VIBE" }],
  // Shows Safari's own "open in the App Store" banner on iPhone.
  itunes: { appId: APP_STORE_ID },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "VIBE",
    locale: "en_US",
    type: "website",
    images: [{ url: "/assets/brand/og-vibe.jpg", width: 1200, height: 630, alt: "VIBE: every rave, every lineup, every ticket." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/brand/og-vibe.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The homepage marks <html> with its motion mode before React hydrates
    // (see components/home/modeScript.ts), so React must not flag those attributes.
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
