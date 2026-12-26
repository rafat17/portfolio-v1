import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build plain files into out/ for GitHub Pages, which has no server
  output: "export",
};

export default nextConfig;
