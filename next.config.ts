import type { NextConfig } from "next";

import path from "path";

const nextConfig: NextConfig = {
  experimental: {
    // Allows server guards to render app/forbidden.tsx (403) instead of a 500.
    authInterrupts: true,
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
