import { NotFound } from "@/components/NotFound/NotFound";

/**
 * App Router 404. Root layout already provides Layout shell;
 * title is set via client Head (not-found does not support metadata export).
 */
export default function NotFoundPage() {
  return <NotFound />;
}
