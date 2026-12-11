import { Suspense } from "react";
import type { Metadata, Viewport } from "next";

import { SITE_METADATA } from "@/components/Layout/siteMetadata";
import { PreviewBanner } from "@/components/Preview/PreviewBanner";

import { roboto, robotoMono } from "./fonts";
import { AppProviders } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_METADATA.siteUrl),
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.title}`,
  },
  description: SITE_METADATA.description,
  authors: [{ name: SITE_METADATA.author }],
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.siteUrl,
    siteName: SITE_METADATA.title,
    images: [{ url: SITE_METADATA.image }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [SITE_METADATA.image],
    creator: SITE_METADATA.author,
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#191919",
  },
};

export const viewport: Viewport = {
  themeColor: "#e8e8e8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoMono.variable}`}>
      <head>
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#191919" />
      </head>
      <body>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
