# Full Stack AI Event Organiser with Next JS, Tailwind, Mobbin, Shadcn UI Tutorial 🔥🔥
## https://www.youtube.com/watch?v=4keJJzL-VCM
<img width="1470" height="956" alt="Screenshot 2025-11-14 at 12 34 45 AM" src="https://github.com/user-attachments/assets/f7f48cdc-a3bf-40e0-b275-cf690e1bdd48" />
<img width="1470" height="956" alt="Screenshot 2025-11-14 at 12 34 16 AM" src="https://github.com/user-attachments/assets/84f2f663-8d0f-413f-a26f-d3674b5e03c5" />

### Make sure to create a `.env` file with following variables -

```
# Deployment used by `npx convex dev`
CONVEX_DEPLOYMENT=

NEXT_PUBLIC_CONVEX_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

CLERK_JWT_ISSUER_DOMAIN=

NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=

GEMINI_API_KEY=
```

## Convex proxy (read this before touching endpoints/images)

Everything Convex-related normally goes through an nginx reverse proxy on a **subdomain** of
`bereg-go.ru` (`bereg-go.ru` itself is served by Vercel, `proxy.bereg-go.ru` is an A-record
pointing at the VPS that runs nginx — see `nginx.config2.md`):

```
browser ─► https://proxy.bereg-go.ru ─► brave-dinosaur-650.convex.cloud
              location /               -> websocket / queries / mutations tunnel
              location /event-images/  -> 30 day disk cache of Convex storage files
```

Only **one** module decides which endpoint is used — `lib/convex-endpoints.js`:

| Consumer | File | Behaviour |
| --- | --- | --- |
| Realtime/queries/mutations in the browser | `app/ConvexClientProvider.jsx` | `CONVEX_CLIENT_URL` |
| Every `next/image` URL | `image-loader.js` (wired in `next.config.mjs` via `loader: 'custom'` + `loaderFile`) | rewrites `/api/storage/<id>` → `/event-images/<id>` and `images.unsplash.com/...` → `/unsplash/...` |
| `/api/auth/*` (server side) | `app/api/auth/*/route.js` | always direct: `NEXT_PUBLIC_CONVEX_URL` |

### Turning the proxy off (temporarily)

Add to `.env.local` and restart the dev server (env values are inlined at build time):

```
NEXT_PUBLIC_USE_CONVEX_PROXY=false
```

That makes the browser connect to `brave-dinosaur-650.convex.cloud` directly and makes
`image-loader.js` return the original Convex storage URL / the Unsplash CDN URL with
`?w=&q=` appended. Unset = proxy ON, so nothing changes in production unless you set the
variable there too. Rollback = set it back to `true` (or delete the line).

### How images are produced

1. `components/unsplash-image-picker.jsx` → `api.files.generateUploadUrl` → POST file →
   `{ storageId }` → `api.files.getImageUrl` → `ctx.storage.getUrl(storageId)`
   (`convex/files.js`) → e.g. `https://brave-dinosaur-650.convex.cloud/api/storage/<id>`,
   stored as `event.coverImage`.
2. `<Image src={event.coverImage}>` → `image-loader.js` (custom loader, so there is **no**
   `/_next/image` optimisation request and `images.remotePatterns` is not enforced).

---

OLD: 

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
