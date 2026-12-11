import type { Core } from "@strapi/strapi";

import {
  getPreviewPathname,
  previewNeedsAuthors,
} from "../src/lib/preview-path";

const config = ({
  env,
}: Core.Config.Shared.ConfigParams): Core.Config.Admin => {
  const clientUrl = env("CLIENT_URL", "http://localhost:3000");
  const previewSecret = env("PREVIEW_SECRET", "");

  return {
    auth: {
      secret: env("ADMIN_JWT_SECRET")!,
    },
    apiToken: {
      salt: env("API_TOKEN_SALT")!,
    },
    transfer: {
      token: {
        salt: env("TRANSFER_TOKEN_SALT")!,
      },
    },
    secrets: {
      encryptionKey: env("ENCRYPTION_KEY")!,
    },
    flags: {
      // disable shit we don't care about to declutter admin panel
      nps: env.bool("FLAG_NPS", false), // NPS score survey thing
      promoteEE: env.bool("FLAG_PROMOTE_EE", false), // enterprise upsells
    },
    preview: {
      enabled: true,
      config: {
        allowedOrigins: [clientUrl, "http://127.0.0.1:3000"],
        async handler(uid, { documentId, status }) {
          if (!previewSecret) {
            return null;
          }

          const document = await strapi.documents(uid as never).findOne({
            documentId,
            status: status as "draft" | "published" | undefined,
            ...(previewNeedsAuthors(uid)
              ? { populate: { authors: true } }
              : {}),
          });

          const pathname = getPreviewPathname(
            uid,
            document as Parameters<typeof getPreviewPathname>[1],
          );
          if (!pathname) {
            return null;
          }

          const params = new URLSearchParams({
            url: pathname,
            secret: previewSecret,
            status: status ?? "draft",
          });
          return `${clientUrl}/api/preview?${params}`;
        },
      },
    },
  };
};

export default config;
