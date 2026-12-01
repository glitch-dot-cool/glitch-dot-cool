import type { ImageAsset } from "@/lib/cms";

export const ABOUT_IMAGES = [
  {
    src: "/about/aboutpage_claude.jpg",
    alt: "about collage — claude",
  },
  {
    src: "/about/aboutpage_oddlogic.jpg",
    alt: "about collage — oddlogic",
  },
  {
    src: "/about/aboutpage_oddlogic_claude.png",
    alt: "about collage — oddlogic claude",
  },
  {
    src: "/about/aboutpage_vaeprism.png",
    alt: "about collage — vaeprism",
  },
] as const satisfies readonly [ImageAsset, ImageAsset, ImageAsset, ImageAsset];

export const ABOUT_DESCRIPTION =
  "glitch.cool is a collective of producers, sound designers, programmers, and visual artists orbiting the glitch aesthetic, founded in 2019.";
