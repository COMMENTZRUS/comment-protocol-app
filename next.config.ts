import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://auth.privy.io https://*.privy.io",
              "frame-src 'self' https://auth.privy.io https://*.privy.io",
              "connect-src 'self' https://auth.privy.io https://*.privy.io https://*.ingest.sentry.io wss://*.privy.io",
              "img-src 'self' data: blob: https:",
              "style-src 'self' 'unsafe-inline' https://auth.privy.io https://*.privy.io",
              "font-src 'self' data: https:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
