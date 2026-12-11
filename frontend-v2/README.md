## Getting Started

```bash
cp .env.example .env.local
# edit CMS_MODE / STRAPI_URL / NEXT_PUBLIC_STRAPI_URL
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### CMS modes

| Mode               | Env                            | Behavior                                                                   |
| ------------------ | ------------------------------ | -------------------------------------------------------------------------- |
| fixtures (default) | unset or `CMS_MODE=fixtures`   | Local fixtures under `src/lib/cms/fixtures` + `public/fixtures`            |
| live               | `CMS_MODE=live` + `STRAPI_URL` | Strapi v5 REST; list helpers paginate for `generateStaticParams` / indexes |

`NEXT_PUBLIC_STRAPI_URL` should match the public Strapi origin so Client Components can resolve markdown `/uploads/...` images.

### Preview

Set the same `PREVIEW_SECRET` in the CMS and frontend env. Set CMS `CLIENT_URL` to the frontend origin (default `http://localhost:3000`). Restart both apps after changing these.

In Content Manager, **Open preview** hits `/api/preview`, enables draft mode, and loads draft (`status=draft`) content. Published preview disables draft mode.

To refresh cached published pages after a CMS change, `POST /api/revalidate` with `Authorization: Bearer <REVALIDATE_SECRET>` (falls back to `PREVIEW_SECRET`). A Strapi webhook can call that URL.
