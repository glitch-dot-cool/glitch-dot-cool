import { revalidateTag } from "next/cache";

import { CMS_CACHE_TAG, secretsMatch } from "@/lib/cms/preview";

function requestSecret(request: Request): string | null {
  const header = request.headers.get("authorization");
  if (header?.toLowerCase().startsWith("bearer ")) {
    return header.slice("bearer ".length).trim();
  }
  return new URL(request.url).searchParams.get("secret");
}

async function revalidateCms(request: Request) {
  const expected =
    process.env.REVALIDATE_SECRET?.trim() || process.env.PREVIEW_SECRET;
  if (!secretsMatch(requestSecret(request), expected)) {
    return new Response("Invalid token", { status: 401 });
  }

  revalidateTag(CMS_CACHE_TAG, "max");
  return Response.json({ revalidated: true, tag: CMS_CACHE_TAG });
}

export async function POST(request: Request) {
  return revalidateCms(request);
}

export async function GET(request: Request) {
  return revalidateCms(request);
}
