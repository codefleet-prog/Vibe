import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi load the dev server's scripts (otherwise
  // client code never runs there). Dev only; no effect on the static export.
  allowedDevOrigins: ["192.168.1.112"],
  turbopack: {
    root: __dirname,
  },
  // Static export: every page is client-rendered with no server data fetching,
  // so the site ships as plain files served by nginx — no Node process to keep
  // alive on the VPS. `next build` writes to out/.
  output: "export",
  // The export target has no Next.js image optimiser at runtime.
  images: { unoptimized: true },
  // Emit /privacy/index.html rather than /privacy.html so nginx serves the
  // directory URLs (/privacy, /terms) that App Store Connect will point at.
  trailingSlash: true,
};

export default nextConfig;
