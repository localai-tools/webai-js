import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retire the catalog, model details, playgrounds and API-reference pages.
  async redirects() {
    return [{ source: "/models/:path*", destination: "/", permanent: true }];
  },
  // Serve only the minified SDK catalog at the historical worker URLs.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/workers/:path*", destination: "/sdk-workers/:path*" }],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: { root: path.join(__dirname, "..") },
};

export default nextConfig;
