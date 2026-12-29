import path from "node:path";
import type { NextConfig } from "next";

// This folder. The app sits one level below the top of the repository, and naming its
// own folder here stops Next from guessing a different one when it finds another
// package-lock.json further up.
const here = path.resolve(__dirname);

const nextConfig: NextConfig = {
  turbopack: { root: here },
  outputFileTracingRoot: here,
  experimental: {
    // The studio at /studio brings one very large file with it, and Next 15.5's
    // bundler fails on a file that size when it merges modules together for the
    // live build. With merging off the build goes through. If a later version of
    // Next builds without this line, it can go.
    turbopackScopeHoisting: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "images-na.ssl-images-amazon.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
