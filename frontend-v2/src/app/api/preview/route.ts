import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { safePreviewPath, secretsMatch } from "@/lib/cms/preview";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const status = searchParams.get("status");
  const path = safePreviewPath(searchParams.get("url"));

  if (!secretsMatch(secret, process.env.PREVIEW_SECRET)) {
    return new Response("Invalid token", { status: 401 });
  }

  if (!path) {
    return new Response("Invalid preview path", { status: 400 });
  }

  const draft = await draftMode();
  if (status === "published") {
    draft.disable();
  } else {
    draft.enable();
  }

  redirect(path);
}
