import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  // CSP removed temporarily so the site loads in Chrome; add back later if needed for Privy
};

export default nextConfig;
