import type { NextConfig } from "next";

const strapiOrigin = (() => {
  const raw =
    process.env.STRAPI_URL?.trim() ||
    process.env.NEXT_PUBLIC_STRAPI_URL?.trim() ||
    "http://localhost:1337";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:1337";
  }
})();

/** Same CMS media origin on the server and in the browser bundle. */
const strapiMediaUrl = (
  process.env.NEXT_PUBLIC_STRAPI_URL?.trim() ||
  process.env.STRAPI_URL?.trim() ||
  ""
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_STRAPI_MEDIA_URL: strapiMediaUrl,
  },
  cacheComponents: true,
  partialPrefetching: true,
  compiler: {
    styledComponents: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors 'self' ${strapiOrigin} http://localhost:1337 http://127.0.0.1:1337`,
          },
        ],
      },
    ];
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
