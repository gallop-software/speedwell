# Speedwell

[![Speedwell](public/images/screenshot.jpg)](https://speedwell.gallop.software)

An elegant, complete website for small businesses that win clients on taste. Speedwell looks like a designer made it just for you, is built to be found by Google and AI assistants, and becomes your own by describing what you want.

**Demo:** [speedwell.gallop.software](https://speedwell.gallop.software)  
**Repository:** [github.com/gallop-software/speedwell](https://github.com/gallop-software/speedwell)  
**Category:** Small Business Template  
**Type:** Website  
**Stack:** Next.js  
**Style:** Artistic, Light  
**Industry:** Small Business, Creative  
**License:** MIT

## Pages

- [Portfolio](https://speedwell.gallop.software/portfolio)
- [Services](https://speedwell.gallop.software/residential)
- [Before & After](https://speedwell.gallop.software/before-after)
- [Team](https://speedwell.gallop.software/meet-the-team)
- [Product Launch](https://speedwell.gallop.software/layout-6)

## Why Speedwell

Most templates look like templates. Speedwell has arched photography, hand-drawn script, refined serif headlines and generous space, so your work is what people remember. It suits interior designers, architects, studios, salons, venues, builders and anyone whose clients judge with their eyes first.

Behind the design is a real business website, not a landing page. Service pages, a portfolio, a journal, a team, testimonials and working contact forms are all here, and every one of them is set up to be read by search engines.

> Beautiful enough to win the client. Structured well enough to be found by them.

## Features

- **Design with a point of view**: elegant type, arched images and quiet motion that feel custom made
- **A whole website**: 15 finished business pages and a journal, ready for your words and photos
- **Seven more home pages**: swap in a carousel, a split screen, a one-page site or a product launch
- **Built to be found**: structured data, titles and share images on every page
- **Made for AI**: clear rules in the code keep Claude on your design, page after page
- **Galleries that sell**: lightbox, masonry, filters and before-and-after stories
- **Forms and search that work**: enquiries reach your inbox, and visitors find any page as they type
- **At home on every screen**: designed for phones, tablets and wide desktops
- **No CMS to maintain**: no plugins, no database and no monthly builder fee

## Built to be found

A good-looking site that nobody finds is a brochure. Speedwell comes from a team whose client sites hold top Google positions in competitive local markets, and it starts you on the same foundation.

| What is in place | Why it matters |
|---|---|
| **Your business, described once** | Name, address, hours and service area in the format Google and AI assistants read, on every page |
| **Structured data on every page** | Services, articles, breadcrumbs and pages are each labelled for what they are |
| **Content in the HTML** | Every page is ready before a visitor arrives, so crawlers that never run JavaScript still read all of it |
| **A page for each service** | Seven service pages, because people search for the service and not for your name |
| **Titles, descriptions and share images** | Written for every page, with one canonical address each |
| **A sitemap that keeps itself** | Add a page or an article and it is listed at the next build |
| **A steady page** | Images carry their size, so nothing jumps while it loads, and only the fonts in use are fetched |

No template can promise you a ranking. This one makes sure nothing in the code holds you back, so your content, reviews and reputation can do their work.

## Everything a business needs

- **Services**: residential, commercial, kitchen and bath, space planning, color, furniture and project management
- **Proof**: a portfolio, before-and-after stories and client testimonials
- **People**: meet the team, join the team and design partners
- **Journal**: 44 sample articles with categories, ready to replace with yours
- **Contact**: a contact page with a form that sends to your inbox
- **Building pieces**: three navigation bars, two footers and more than 60 components that share one style

## Make it yours with AI

Open the project in [Gallop](https://gallop.software) or Claude Code and say what you want. Start here:

```prompt
Make this site mine. I run a landscape design studio in Austin called Fern & Stone.
Rewrite every page for my services, and update the business details that
Google reads. Ask me for anything you need to know.
```

```prompt
Change the colors to deep green and warm cream, and pick a headline font that
feels calm and modern. Keep the contrast easy to read.
```

```prompt
Add a page for each of my services, with its own title, description and
structured data, and link them from the menu.
```

```prompt
Check every page the way Google would. Fix weak titles, missing alt text and
anything in the structured data that is not true of my business.
```

AI does well here because the project tells it how. The rules are written down in `CLAUDE.md` and checked automatically, so the tenth page matches the first.

## Get started

1. [Download Gallop](https://gallop.software/download), free for Mac and Windows
2. Open **Actions**, choose **Speedwell** and use the template
3. Start the site, then tell the AI about your business

Prefer your own tools? You need Node.js 22 or newer.

```bash
git clone https://github.com/gallop-software/speedwell.git my-site
cd my-site
npm install
npm run dev
```

When you are ready, ask the AI to put it online. Speedwell is set up for Cloudflare Workers, and [the deployment guide](_scripts/deploy-cloudflare.md) covers every step, including email and spam protection.

Before you launch, put your own details in `src/app/metadata.tsx`. It is what Google and AI assistants will say about you.

## Technologies

### Frontend (Runtime)

A current, widely used stack, so any developer or AI can pick it up.

- **Next.js** `16.4` - the framework
- **React** `19.3` - the interface
- **Tailwind CSS** `4.3` - the styling
- **TypeScript** `5.9` - safer changes
- **Framer Motion** `12.43` - animation
- **Headless UI** `2.2` - accessible menus and dialogs
- **Swiper** `12.2` - carousels
- **FlexSearch** `0.8` - site search

### Hosting

- **Cloudflare Workers** through OpenNext
- **Cloudflare Email Service** and Turnstile for forms

## License

MIT. Use it for your own business or your clients' sites. See [LICENSE](LICENSE).

Made by [Gallop](https://gallop.software): [Chris Baldelomar](https://github.com/webplantmedia), [Niel Wostan](https://github.com/NielWostan) and [Rabpreet Singh](https://github.com/Rabpreet1233).
