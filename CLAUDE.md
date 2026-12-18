# Speedwell — Gallop Canon Template

Speedwell is a Next.js template for small businesses built on the Gallop Canon architecture system. Canon provides ESLint rules (`@gallop.software/canon/eslint`) and an audit CLI (`gallop audit`) that enforce the patterns below. The `CLAUDE.md` file is the canonical AI reference — there is no auto-generation pipeline.

## Auto-Generated Files — Never Edit Manually

| File | Regenerate With | Triggered By |
|---|---|---|
| `_data/_blog.json` | `npm run blog` | Adding/editing posts in src/app/(post)/post/<slug>/ |
| `public/search-index.json` | `npm run search` | Content changes |

## Build Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Local Next.js build (auto-runs npm run blog); `npm run search` crawls it |
| `npm run cf:build` | Production build for Cloudflare Workers (OpenNext), from `.env.production` |
| `npm run cf:preview` | Build and run in the Workers runtime locally |
| `npm run cf:deploy` | Build and deploy to Cloudflare |
| `npm run cf:secrets` | Push `.env.production` to the Worker's secret store |
| `npm run blog` | Regenerate blog metadata |
| `npm run search` | Regenerate search index |
| `npm run lint` | ESLint check (run after edits) |
| `npm run ts` | TypeScript check |
| `npm run check` | lint + ts combined |
| `npm run prettier` | Format code |

The site deploys to Cloudflare Workers only. Runtime code must work without a filesystem, and form mail goes through the `EMAIL` binding (`src/utils/send-email.ts`). The whole process is in `_scripts/deploy-cloudflare.md`.

## File & Folder Authority

These rules govern what AI is allowed and forbidden to do when creating, moving, or modifying files and folders.

### Defined `/src` Structure

```
src/
├── app/          # Routes, layouts, metadata (Next.js App Router)
│   └── {route}/
│       ├── page.tsx
│       └── _blocks/  # Co-located page-specific blocks
├── components/   # Reusable UI primitives
├── hooks/        # Custom React hooks
├── styles/       # CSS, Tailwind, fonts
├── tools/        # Utility tools
├── utils/        # Utility functions
└── state.ts      # Global state
```

### App Router Structure

Routes must use Next.js route groups. At minimum, `(default)` must exist:

```
src/app/
├── (default)/        # Required - default layout group
│   ├── layout.tsx
│   └── {routes}/
├── (hero)/           # Optional - hero layout variant
├── api/              # API routes (exception - no grouping)
├── layout.tsx        # Root layout
└── metadata.tsx      # Shared metadata
```

- All page routes must be inside a route group (parentheses folder)
- Never create routes directly under `src/app/` (except `api/`, root files)
- New route groups are allowed freely when a new layout variant is needed

### File Structure Rules

**Blocks:**
- Co-located in `_blocks/` subdirectories alongside each page route
- Singleton naming: `hero.tsx` (one per page), numbered when multiple: `content-2.tsx`, `content-3.tsx`
- Import with relative paths: `import Hero from './_blocks/hero'`
- Example: `src/app/(default)/furniture/_blocks/hero.tsx`

**Posts:**
- Each post is a folder under `src/app/(post)/post/<slug>/` with two files:
  - `page.tsx` — route + `const metadata: PageMetadata = {...}` + `PageWrapper` wrapping `<Content />` imported from `./content`
  - `content.tsx` — owns the post body (`TITLE`, `Details`, exported `Content` for the page route, exported `BlogContent` for the sidebar/index card)
- The blog index (`src/components/blog/blog-client.tsx`) dynamic-imports `./content` to render the in-sidebar preview
- `npm run blog` extracts the metadata block from each post's `page.tsx` into `_data/_blog.json`

**Components:**
- Simple components: Single file in `src/components/`
- Complex components: Folder with `index.tsx`
- Use folders when component has multiple sub-files

### DO — What AI IS Allowed To Do

- Create files only inside existing Canon-defined zones
- Place new files in the zone that matches their architectural role
- Follow existing folder conventions within a zone
- Reuse existing folders when possible
- Create new route groups in `src/app/` when new layouts are needed
- Create new archive content folders (like `portfolio/`) in `/src`
- Create dotfiles/directories at project root (`.github/`, `.cursor/`, etc.)
- Import generated `_data/*.json` in runtime code via the `@/data/*` alias (bundled at build time)
- Ask for confirmation if the correct zone is ambiguous

### DO NOT — What AI Is Forbidden To Do

- Create new top-level directories (except dotfiles)
- Create new folders in `/src` (except archive content or route groups)
- Place files outside Canon-defined zones
- Mix responsibilities across zones (components importing blocks, etc.)
- Reorganize or move folders without explicit instruction
- Invent new organizational conventions
- Create placeholder or speculative files
- Import from `_scripts/` in runtime code (Node-only deps: `fs`, `jsdom`, etc.)
- Read `_data/*.json` from disk at runtime (`fs.readFileSync` + `process.cwd()`) — there is no filesystem on edge/Workers runtimes, so it silently returns empty; import via `@/data/*` instead
- Manually edit files in `_data/` (generated only)

## Enforced Patterns (ESLint)

These patterns are enforced by `@gallop.software/canon/eslint`. Violations will be flagged.

- **001: Server-First Blocks** — `gallop/no-client-blocks` — Blocks must be server components
- **002: Layout Hierarchy** — `gallop/no-container-in-section` — No Container inside Section
- **003: Typography Components** — `gallop/prefer-typography-components` — Use Paragraph/Span, not raw tags
- **004: Component Props** — `gallop/prefer-component-props` — Use props over className for supported styles
- **006: Block Naming** — `gallop/block-naming-convention` — Descriptive kebab-case naming, PascalCase exports
- **007: Import Paths** — `gallop/prefer-alias-imports` — @/ aliases, direct file imports
- **008: Tailwind Only** — `gallop/no-inline-styles` — No inline styles in blocks, components allowed for dynamic values
- **009: Color Tokens** — `gallop/no-raw-colors` — Use semantic color tokens
- **012: Icon System** — `gallop/no-inline-svg` — Iconify with Icon component
- **014: clsx Not classnames** — `gallop/no-classnames-package` — Use clsx, never classnames package
- **018: Layout Components** — `gallop/prefer-layout-components` — Use Grid/Columns, not raw div with grid
- **019: Background Image Rounded** — `gallop/background-image-rounded` — Background images must have rounded="rounded-none"
- **020: No Arbitrary Colors** — `gallop/no-arbitrary-colors` — Use defined color tokens, not arbitrary color values
- **021: Cross-Zone Import Boundaries** — `gallop/no-cross-zone-imports` — Enforce import boundaries between Canon zones
- **024: React Intersection Observer** — `gallop/no-native-intersection-observer` — Use react-intersection-observer package, not native API
- **025: No Components in Blocks** — `gallop/no-component-in-blocks` — Exported component functions must be in components folder; non-exported content components are allowed in blocks
- **026: List Components** — `gallop/prefer-list-components` — Use List/Li, not raw ul/li tags
- **027: Luxon for Dates** — `gallop/no-native-date` — Use Luxon DateTime, not native JavaScript Date
- **028: Custom Image Component** — `gallop/no-next-image` — Use the Image component, not next/image
- **029: Studio Data Is a Reference** — `gallop/no-studio-data-import` — Never import `_studio.json`; write image URLs and dimensions in the code

## Documentation Patterns

These patterns are not enforced by ESLint but should be followed.

- **005: Page Structure** — PageWrapper, generatePageMetadata pattern
- **010: Spacing System** — Standard padding/margin values
- **011: Responsive Mobile-First** — sm/md/lg/xl breakpoint usage
- **013: New Component Pattern** — Props for margin/color/fontSize
- **015: No Inline Hover Styles** — Tailwind for hover states
- **016: Client Extraction** — Extract hooks to components, not blocks (see Pattern 001 for enforcement)
- **017: SEO Metadata** — PageMetadata structure, structured data (see Search and AI Discovery)

## Color Token System

All colors use semantic tokens defined in `src/styles/tailwind.css` `@theme`:

- **Surface**: `body`, `body-light`, `body-dark`, `body2`
- **Text**: `contrast`, `contrast-light`, `contrast-dark`
- **Overlay** (fixed — don't flip in dark mode): `overlay`, `overlay-text`
- **Accents**: `accent`, `accent-light`, `accent-dark`, `accent-contrast`, `accent2`, `accent2-light`, `accent2-dark`, `accent2-contrast`, `accent3`, `accent3-light`, `accent3-dark`, `accent3-contrast`, `accent4`, `accent4-light`, `accent4-dark`, `accent4-contrast`, `accent5`, `accent5-light`, `accent5-dark`, `accent5-contrast`, `accent6`, `accent6-light`, `accent6-dark`, `accent6-contrast`

**Never use**: `gray-*`, `white`, `black`, `slate-*` — always map to a semantic token.

## Component Quick Reference

- `Heading` - props: `as`, `color`, `margin`, `fontSize`, `fontWeight`, `textAlign` (h1/h4 default text-accent; h2/h3/h5/h6 default text-contrast)
- `Paragraph` - props: `color`, `margin`, `fontSize`, `lineHeight`, `textAlign`
- `Span` - props: `color`, `margin`, `fontSize` (Inline text, mb-0 default)
- `Label` - props: `color`, `margin`, `fontSize`, `fontWeight`, `textAlign`
- `Accent` - props: `color`, `margin`, `size`, `textAlign` (Has conditional text-shadow when color='text-body')
- `Quote` - props: `variant`, `color`, `margin`, `fontSize`, `fontWeight`, `textAlign`
- `Section` - props: `overlayColor` (Wraps content with Container. Default overlay bg-overlay/30)
- `Cover` - props: `overlayColor` (Full-height hero-style with image backgrounds)
- `Columns` - props: `cols`, `gap`, `align`
- `Column`
- `Button` - props: `href`, `variant`, `icon`, `iconPlacement`, `margin`, `dark` (dark prop flips light/dark variant class sets (render-time boolean, not CSS dark mode))
- `Icon` (Iconify icon wrapper. Always include sizing class (w-5 h-5))
- `Image` - props: `src`, `width`, `height`, `alt`, `href`, `caption`, `rounded`, `aspect` (Write the full URL, width and height from `_data/_studio.json` — see Adding an Image. An `href` to an image file opens the lightbox)
- `HlsVideo` - the site's video player (`src/components/hls-video.tsx`, from webplant.media). Props: `src` (full address of an HLS master playlist on the CDN), `poster` (full address of the poster), `aspectRatio`, `fit` (`cover` crops the picture to a box sized by its parent), `controls`, `muted`, `loop`, `autoplay` (play in view, pause out of view), `playbackRate`, `aria-label`. Streams through hls.js, loaded on demand, and only one video plays at a time (`src/hooks/use-active-video.ts`). A video is `videos/<slug>.mp4` in the bucket plus `videos/<slug>-hls/master.m3u8` and `videos/<slug>-poster.jpg`, made with `node _scripts/video/encode-hls.mjs videos/<slug>.mp4 --out <tmp> --upload` (add `--max-height 1440` for a 4K source, so no rendition is larger than a player can show). hls.js fetches the playlist with XHR, so the bucket carries a CORS policy (GET/HEAD from the site's domain and localhost:3000; `wrangler r2 bucket cors list <bucket>`): a site on a new domain has to be added there, or every video fails with a CORS error while its poster still shows

## Adding an Image

Images are not looked up at runtime. Every image in the code carries its own full URL, width and height, copied from `_data/_studio.json`, which lists each image and the size of each file:

```json
"/flowers.png": {
  "o":  { "w": 1200, "h": 1445 },
  "f":  { "w": 1200, "h": 1445 },
  "sm": { "w": 300,  "h": 361 },
  "md": { "w": 700,  "h": 843 },
  "c": 0
}
```

1. Find the entry by the image's path.
2. Pick a size that exists in the entry: `sm` (300 wide), `md` (700), `lg` (1400) or `f` (full, up to 2560). This image has no `lg`.
3. Build the URL: the `_cdns` entry that `c` points at, then `/images`, then the path with the size's suffix (`-sm`, `-md`, `-lg`, none for full). Thumbnails keep `.png` and `.jpeg`; every other format becomes `.jpg`.
4. Write that URL with that size's `w` and `h`:

```tsx
<Image
  src="https://speedwell-cdn.gallop.software/images/flowers-md.png"
  width={700}
  height={843}
  alt="Flowers"
/>
```

- **Lightbox**: add `href` with the full-size URL. `GalleryItem` takes the same props.
- **Backgrounds**: `Cover` takes `imageSrc`, `imageWidth`, `imageHeight`; `Section` takes `imageSrc` only.
- **Cards, profiles and testimonials** take `image` or `img` with `width` and `height`.
- **Page metadata**: `featuredImage` and `openGraph.image` are `{ url, width, height }`; `twitter.image` and schema.org `image` are the URL.
- Width and height describe the file. To show an image smaller, keep the file's shape (a 700×414 logo shown at `width={200} height={118}`) or size it with classes.

## Search and AI Discovery

- **The business is described once**, in `defaultStructuredData` in `src/app/metadata.tsx`. It holds the demo's details: replace every one with the real business's before launch, matching its Google Business Profile.
- **Every page's structured data is made from its `metadata`** by `src/utils/structured-data.ts` and put in the HTML by `PageWrapper`: the page, its breadcrumb, a `BlogPosting` for a post, and a `Service` when `service: '<name>'` is set. Add other types through `structuredData`. Do not write a breadcrumb by hand.
- Set `alternates.canonical` to the page's path on every page. The share address and the structured data are made from it, with `NEXT_PUBLIC_PRODUCTION_URL` as the domain, so never write the site's own domain in a page.
- **Never mark up a rating or review** the site does not show, and never invent one.
- One `h1` a page, a title of about 60 characters, a description of about 155, and `alt` text on every image that says something.
- Render text on the server. JSON-LD goes in a plain `<script>`, never `next/script`, which adds it only after JavaScript runs.

## State Management

valtio store at `src/state.ts`. Read with `useSnapshot(state)`, write with `state.propName = value`.

Available state: `playVideo`, `offsetTop`, `windowHeight`, `lastOffsetTop`, `isScrolling`, `dialogOpen`, `activeVideoId` (the one `HlsVideo` allowed to play, managed by `useActiveVideo`), `scrollingDirection`, `lastScrollingDirection`, `lockScrollDirection`.

## Template-Specific Rules

- Use the color prop on typography components (Heading, Paragraph, Label, Span, Accent)
- Use props (fontSize, margin, fontWeight, textAlign) instead of className when a component prop exists
- Import icons from @iconify/icons-heroicons/ or @iconify/icons-lucide/
- Run npm run blog after adding/editing posts in src/app/(post)/post/<slug>/

## Do NOT

- Use `'use client'` in blocks - extract to components
- Use raw `<p>`, `<span>`, or `<h1>`–`<h6>` - use Paragraph/Span/Heading components
- Use className for margin/color/fontSize when component has props
- Use Container inside Section - Section already provides containment
- Use `classnames` package - use `clsx` instead
- Use inline styles for hover states - use Tailwind classes
- Use native `IntersectionObserver` - use `react-intersection-observer` package
- Use inline `<svg>` in blocks - use the Icon component with Iconify icons
- Use deep relative imports (`../../`) - use `@/` alias imports
- Use gray-*, white, black, slate-* — always map to a semantic token
- Put text color in className when component has a color prop
- Import `_data/_studio.json` or look images up at runtime - write the URL, width and height in the code
- Guess an image's URL or dimensions - copy them from `_data/_studio.json`
- Read _data/*.json with fs at runtime - import via @/data/* (no filesystem on Workers)
- Manually edit files in _data/ (generated only)

## Post-Edit Verification

After editing files:
1. Run `npm run lint`
2. Run `npm run ts`
3. Fix any violations before committing

Note: Only lint files you edited, not the entire codebase.
