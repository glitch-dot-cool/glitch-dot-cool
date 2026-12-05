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
