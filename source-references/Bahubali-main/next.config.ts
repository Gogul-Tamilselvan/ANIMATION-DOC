import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export a fully static site (no server runtime) → drop the `out/` folder on
  // any static host (Netlify, etc.). The experience is 100% client-rendered.
  output: "export",
  // We don't use next/image, but static export requires this if it's ever added.
  images: { unoptimized: true },
  // Hide the dev overlay badge so it never intrudes on the cinematic frame.
  devIndicators: false,
};

export default nextConfig;
