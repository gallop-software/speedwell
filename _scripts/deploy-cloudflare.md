# Deploy to Cloudflare Workers

Speedwell runs on Cloudflare Workers through the [OpenNext](https://opennext.js.org/cloudflare) adapter. Every config file it needs is already here. This page is the reference, for you and for your AI assistant.

## Let AI do it

Connect Cloudflare in Gallop, or run `npx wrangler login`, then give your assistant this:

```
Deploy this site to Cloudflare Workers, following _scripts/deploy-cloudflare.md.
Ask me for my production URL and form email values, fill in .env.production,
deploy, then push the secrets. Tell me the live URL when it is done.
Never commit .env.production.
```

## The Three Kinds of Cloudflare Files

Speedwell ships Cloudflare-ready. **If you forked or generated this repo, every config file already exists — you do not create any of them.** The only file you add by hand is `.env.production`.

**1. Config files — already in the repo, keep them**

| File | What it does for Cloudflare |
|---|---|
| `wrangler.jsonc` | The Worker manifest. Names the Worker, points at the build output, declares bindings (including `EMAIL` for form mail) and the `nodejs_compat` flag. Wrangler reads this on every command. |
| `open-next.config.ts` | Tells the OpenNext adapter how to convert the Next.js build into a Worker. Prerendered pages and the sitemap are served read-only from Workers static assets; nothing is regenerated between deploys. |
| `next.config.mjs` | Its last line calls `initOpenNextCloudflareForDev()`, which makes Cloudflare bindings available during `npm run dev`. It is a no-op in production builds. |
| `package.json` | Holds the `cf:*` scripts, `@opennextjs/cloudflare` as a dependency and `wrangler` as a dev dependency. |
| `_scripts/production-env.mjs` | Runs the Cloudflare build with `.env.production` as the only source of live settings, checks the result, and writes `.dev.vars` for local previews. |
| `.env.production.sample` | Placeholder copy of the secrets you'll need. Safe to commit — it contains no real values. |

**2. Files you create — never committed**

| File | How to create it | Why |
|---|---|---|
| `.env.production` | `npm run cf:setup` (copies the sample) | Real secret values. `npm run cf:build` builds from this file, and `npm run cf:secrets` uploads its contents to Cloudflare's secret store. |
| `.dev.vars` | Rewritten by every `npm run cf:preview` | Local-preview copy of your secrets, the format the Workers runtime expects — with form mail redirected to the developer address and Turnstile off, so a preview can never reach your client. Do not edit it. |

Both are covered by the `.env*` and `.dev.vars*` rules in `.gitignore`, so they stay out of Git automatically. **Never commit either one.**

**3. Build output — generated, never commit**

| Path | Created by |
|---|---|
| `.open-next/` | `npm run cf:build` — contains `worker.js` and the static `assets/` that `wrangler.jsonc` points at |
| `.wrangler/` | Wrangler's local state and cache |
| `cloudflare-env.d.ts` | `npm run cf:typegen` — TypeScript types for your bindings |

All three are already gitignored. `.open-next/` does not exist until you build, which is why `cf:deploy` and `cf:preview` always run the build first.

## The Deployment Sequence

This is what the AI runs on your behalf, in this order:

```bash
npm run cf:setup     # scaffolds .env.production
# fill in .env.production with your values
npm run cf:deploy    # build + deploy — creates the Worker on first run
npm run cf:secrets   # push .env.production to the Worker's secret store (after the Worker exists)
```

In Gallop, connecting Cloudflare puts `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment, and wrangler picks them up. Anywhere else, run `npx wrangler login` first.

Order matters: `cf:secrets` cannot create a Worker, so deploy once first. After that, secrets and code are independent — you only re-run `cf:secrets` when a value changes, and every later deploy reuses them.

**How `cf:secrets` finds the right Worker:** it runs `wrangler secret bulk .env.production`, which targets your authenticated Cloudflare account plus the Worker named in `wrangler.jsonc` — no URL involved. It uploads *every* key in the file, `NEXT_PUBLIC_PRODUCTION_URL` included; that one is harmless as a secret but has no effect, because `NEXT_PUBLIC_*` values are inlined at build time rather than read at runtime.

- **Authenticate first.** Either set `CLOUDFLARE_API_TOKEN` in your environment (what Gallop does for you when you connect Cloudflare) or run `npx wrangler login` for OAuth, cached in `~/.wrangler`. If your account can't be inferred from the token, also set `CLOUDFLARE_ACCOUNT_ID`. Wrangler ships as a dev dependency, so `npx` runs the local copy — no global install needed. Without auth, `cf:secrets` and `cf:deploy` can't reach Cloudflare.
- **Names must match.** The `name` in `wrangler.jsonc` must equal the Worker's actual name in your dashboard. If a Git-connected deploy created it under a different name, update `wrangler.jsonc` to match — otherwise `cf:secrets` pushes to a nonexistent Worker.

## `.env.production` Is the Only Source of Live Settings

Next.js and OpenNext both read `.env.local` during a production build, *ahead of* `.env.production` — so a local file can quietly put development values (a `localhost` URL, the developer's address as the form recipient) into a live site. `npm run cf:build` prevents that: it loads `.env.production` into the process environment, where it beats every env file, then compares the built bundle against the file and **fails the build if they differ**. On success it prints the site URL, sending address, form recipient and whether Turnstile is on — read that summary before deploying.

To build for another hostname without editing the file, set `SITE_URL`:

```bash
SITE_URL=https://staging.yourdomain.com npm run cf:deploy
```

## Form Email

Form mail goes through Cloudflare [Email Service](https://developers.cloudflare.com/email-service/), using the `EMAIL` binding in `wrangler.jsonc` (`src/utils/send-email.ts`). Its settings are `EMAIL_DOMAIN`, `EMAIL_FROM_NAME`, `EMAIL_TO`, `EMAIL_DEV_TO` and `EMAIL_DEV_NAME`.

- **Onboard the sending domain first.** In the Cloudflare dashboard, go to **Compute → Email Service → Email Sending** and add the domain you put in `EMAIL_DOMAIN` (a subdomain such as `cf.yourdomain.com` keeps it apart from your normal mail). Cloudflare adds the DNS records. Until this is done, sends fail.
- **Who gets the mail.** The site owner (`EMAIL_TO`) with the developer copied (`EMAIL_DEV_TO`). In development, only the developer. The visitor never gets a copy — a bot could otherwise use the form to mail any address — and is set as Reply-To instead.
- **In `npm run dev` the binding is simulated:** the message is logged and written under `.wrangler/`, and nothing leaves your machine. Add `"remote": true` to the `send_email` entry in `wrangler.jsonc` to send for real from dev; that needs a Cloudflare login, so it is off by default.
- **Spam protection.** Every form includes `<FormProtection />`: a hidden honeypot field, plus the [Turnstile](https://developers.cloudflare.com/turnstile/) widget when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set. Add `<FormProtection />` to any new form you build.

## Renaming the Worker

`wrangler.jsonc` ships with the Worker named `speedwell`. If you rename it, **two values must change together**:

```jsonc
{
  "name": "your-site-name",           // ← 1. the Worker name
  "services": [
    {
      "binding": "WORKER_SELF_REFERENCE",
      "service": "your-site-name"     // ← 2. must be identical to "name"
    }
  ]
}
```

`WORKER_SELF_REFERENCE` is how the Worker calls itself, which OpenNext relies on. If the two strings drift apart, the deploy succeeds and the site fails at runtime — a confusing failure worth avoiding.

## Git-Connected Builds

If you connect the repo in the Cloudflare dashboard instead of deploying from your machine:

- **Build command:** `npm run cf:build`
- **Deploy command:** `npx opennextjs-cloudflare deploy` (the same command `npm run cf:deploy` uses)
- **Build variables:** set `NEXT_PUBLIC_PRODUCTION_URL` here (and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` if you use Turnstile). Anything prefixed `NEXT_PUBLIC_` is inlined into the JavaScript at build time, so it must exist as a *build* variable — a runtime secret is too late. There is no `.env.production` in a Git-connected build, so `cf:build` uses the build variables as they are and stops if `NEXT_PUBLIC_PRODUCTION_URL` is missing.
- **Secrets:** `EMAIL_*` and `TURNSTILE_SECRET_KEY` are read at runtime, so `npm run cf:secrets` (or the dashboard's secret UI) covers them. They do not belong in build variables.

Custom domains live under the Worker's **Settings → Domains & Routes**.

## Workers Runtime Constraints

Workers is not Node.js, and two limits shape how you write code for it:

- **There is no filesystem.** `fs.readFileSync(process.cwd() + '/_data/...')` does not throw on Workers — it silently returns empty, so your content vanishes with no error. Always import generated JSON through the `@/data/*` alias so it is bundled at build time. This is an enforced Canon rule; see [CLAUDE.md](../CLAUDE.md).
- **`nodejs_compat` is required.** The flag in `wrangler.jsonc` provides the Node APIs Next.js expects. Removing it breaks the build.

## Quick Reference

| Command | What it does |
|---|---|
| `npm run cf:setup` | Scaffold `.env.production` from the sample |
| `npm run cf:build` | Regenerate blog data, build the Worker into `.open-next/` from `.env.production`, and verify the result |
| `npm run cf:preview` | Build and run the real Workers runtime locally, with form mail sent only to the developer |
| `npm run cf:deploy` | Build and deploy to Cloudflare |
| `npm run cf:upload` | Build and upload a new Worker version without making it live (staged rollouts) |
| `npm run cf:secrets` | Push `.env.production` to the Worker's secret store |
| `npm run cf:typegen` | Regenerate `cloudflare-env.d.ts` from your bindings |
