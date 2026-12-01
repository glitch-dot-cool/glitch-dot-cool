import type { Metadata } from "next";

import { About } from "@/components/About/About";
import { Flex } from "@/design-system/Flex/Flex";

import { ABOUT_DESCRIPTION, ABOUT_IMAGES } from "./aboutImages";

export const metadata: Metadata = {
  title: "about",
  description: ABOUT_DESCRIPTION,
};

export default function AboutPage() {
  return (
    <Flex justify="center">
      <About images={ABOUT_IMAGES} />
    </Flex>
  );
}
