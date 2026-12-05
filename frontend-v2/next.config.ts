import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    // enable for local dev so next can hit localhost
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    // strapi uploads (local + production)
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "api.glitch.cool",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
