import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // CSP removed temporarily so the site loads in Chrome; add back later if needed for Privy
  // async headers() { ... }
};

export default nextConfig;
