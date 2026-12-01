import type { Metadata } from "next";

import { Contact } from "@/components/Contact/Contact";

export const metadata: Metadata = {
  title: "contact",
};

export default function ContactPage() {
  return <Contact />;
}
