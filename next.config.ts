import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { proxyTimeout: 180000 },
  async rewrites() {
    return [{source:"/api/backend/:path*",destination:(process.env.BACKEND_URL || "http://127.0.0.1:8000")+"/:path*"}];
  }
};
export default config;

