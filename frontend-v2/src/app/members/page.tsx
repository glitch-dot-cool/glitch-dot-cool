import type { Metadata } from "next";

import { MembersList } from "@/components/Members/MembersList";
import { listAuthorDetails } from "@/lib/cms";

export const metadata: Metadata = {
  title: "members",
};

export default async function MembersPage() {
  const authors = await listAuthorDetails();
  return <MembersList authors={authors} />;
}
