# Changelog

## 2026-12-17

- Structured data is in the HTML of every page, made from the page's own metadata (`src/utils/structured-data.ts`): the page, breadcrumbs, `BlogPosting` for posts and `Service` for service pages
- The business is described once in `src/app/metadata.tsx`; the placeholder medical details, ratings and reviews are gone
- Share addresses are made from the canonical path and `NEXT_PUBLIC_PRODUCTION_URL`, so a copied site no longer points at the demo
- Fonts are no longer preloaded: a page fetches the few files it uses, not all 42
- The block demo pages (`/block/*`), `npm run blocks` and the iframe height hook are removed
- New README, and the Cloudflare reference moved to `_scripts/deploy-cloudflare.md`
- Videos stream from the site's own CDN: `HlsVideo` (`src/components/hls-video.tsx`) plays an HLS ladder through hls.js, loaded only when a video is near, and one video plays at a time. The home page's two videos use it, and nothing is loaded from Vimeo there
- `_scripts/video/encode-hls.mjs` turns a video in the bucket into the ladder and a poster
- Vimeo is gone from the template: `VideoPopup` and `VideoBackground` take a playlist `src` and a `poster` and play through `HlsVideo`; `VimeoPlayer`, `VimeoAutoPlayer`, `Video` and `@vimeo/player` are removed

## 2026-11-14

- Images are written out in full: every image in the code carries its own URL, width and height from `_data/_studio.json`, and nothing is looked up at runtime. The `size` and `mediaLink` props, `src/utils/studio-helpers.ts` and the studio table in the browser bundle are gone
- `npm run images` checks every image URL and size in `src/` against `_data/_studio.json`, and is part of `npm run check`
- `featuredImage` and `openGraph.image` in page metadata are `{ url, width, height }`
- The template deploys to Cloudflare Workers only; Vercel support is removed, along with `@vercel/analytics` and the `revalidate` settings that existed for Vercel's ISR
- Contact forms send through Cloudflare Email Service only; the Mailgun path and its `MAILGUN_*` settings are removed, and `EMAIL_DOMAIN` is now required

## 2026-10-12

- Contact forms send through Cloudflare Email Service on Cloudflare (when `EMAIL_DOMAIN` is set) and through Mailgun on Vercel, from one form and one API route
- Add form spam protection: Turnstile, a honeypot field, input validation and attachment limits
- Form mail no longer sends a copy to the visitor; they are the Reply-To, and the developer is copied openly
- `npm run cf:build` builds from `.env.production` whatever other env files are on disk, and fails if the bundle does not match it; the site URL is no longer hardcoded
- `npm run cf:preview` sends form mail only to the developer and turns Turnstile off

## 2025-04-28

- Update template to Tailwind CSS v4.1.4

## 2025-04-10

- Update template to Tailwind CSS v4.1.3

## 2025-03-22

- Update template to Tailwind CSS v4.0.15

## 2025-02-10

- Update template to Tailwind CSS v4.0.6

## 2025-01-23

- Update template to Tailwind CSS v4.0

## 2024-10-07

- Tidy tier data on pricing page

## 2024-09-23

- Fix incorrect date format on blog post page ([#1632](https://github.com/tailwindlabs/tailwind-plus-issues/issues/1632))
- Update all images to use absolute paths ([#1631](https://github.com/tailwindlabs/tailwind-plus-issues/issues/1631))

## 2024-09-13

- Update dependencies

## 2024-09-12

- Initial release
