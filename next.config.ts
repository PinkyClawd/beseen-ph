import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Disable static generation for API routes
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
