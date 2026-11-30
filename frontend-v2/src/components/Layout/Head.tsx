"use client";

import { useEffect } from "react";
import { useTheme } from "styled-components";

import { SITE_METADATA } from "./siteMetadata";

export type HeadMetaTag = {
  name?: string;
  property?: string;
  content: string;
};

export type HeadProps = {
  title: string;
  description?: string;
  lang?: string;
  meta?: HeadMetaTag[];
};

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
}

function upsertLink(rel: string, attributes: Record<string, string>) {
  const selector = `link[rel="${rel}"]${
    attributes.sizes ? `[sizes="${attributes.sizes}"]` : ""
  }`;
  let element = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement("link");
    document.head.appendChild(element);
  }
  element.setAttribute("rel", rel);
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
}

export const Head = ({
  title,
  description = "",
  lang = "en",
  meta = [],
}: HeadProps) => {
  const currentTheme = useTheme();
  const metaDescription = description || SITE_METADATA.description;
  const defaultTitle = SITE_METADATA.title;
  const siteUrl = SITE_METADATA.siteUrl;
  const metaImage = `${siteUrl}${SITE_METADATA.image}`;
  const domain = siteUrl.replace(/^https?:\/\//, "");
  const fullTitle = defaultTitle ? `${title} | ${defaultTitle}` : title;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = fullTitle;

    upsertLink("stylesheet", {
      href: "https://fonts.googleapis.com/css?family=Roboto:400,700|Roboto+Mono&display=swap",
    });

    upsertMeta('meta[name="description"]', {
      name: "description",
      content: metaDescription,
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: metaDescription,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: siteUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: metaImage,
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:creator"]', {
      name: "twitter:creator",
      content: SITE_METADATA.author,
    });
    upsertMeta('meta[property="twitter:domain"]', {
      property: "twitter:domain",
      content: domain,
    });
    upsertMeta('meta[property="twitter:url"]', {
      property: "twitter:url",
      content: siteUrl,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: metaDescription,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: metaImage,
    });
    upsertMeta('meta[name="msapplication-TileColor"]', {
      name: "msapplication-TileColor",
      content: "#191919",
    });
    upsertMeta('meta[name="theme-color"]', {
      name: "theme-color",
      content: currentTheme.colors.scale_5,
    });

    for (const tag of meta) {
      if (tag.name) {
        upsertMeta(`meta[name="${tag.name}"]`, {
          name: tag.name,
          content: tag.content,
        });
      } else if (tag.property) {
        upsertMeta(`meta[property="${tag.property}"]`, {
          property: tag.property,
          content: tag.content,
        });
      }
    }

    upsertLink("apple-touch-icon", {
      sizes: "180x180",
      href: "/apple-touch-icon.png",
    });
    upsertLink("icon", {
      type: "image/png",
      sizes: "32x32",
      href: "/favicon-32x32.png",
    });
    upsertLink("icon", {
      type: "image/png",
      sizes: "16x16",
      href: "/favicon-16x16.png",
    });
    upsertLink("manifest", { href: "/site.webmanifest" });
    upsertLink("mask-icon", {
      href: "/safari-pinned-tab.svg",
      color: "#191919",
    });
  }, [
    currentTheme.colors.scale_5,
    domain,
    fullTitle,
    lang,
    meta,
    metaDescription,
    metaImage,
    siteUrl,
    title,
  ]);

  return null;
};
