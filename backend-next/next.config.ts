import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set Turbopack root to silence workspace warning
  turbopack: {
    root: process.cwd(),
  },

};

export default nextConfig;
