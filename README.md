# Ground Up

A one-page site for a cold-drinks bar where every drink is built around one ingredient. Swipe or drag the cup, press ← →, or tap a thumbnail: the whole page recolours, the next cup swings in, a giant word slides in behind it and the ingredients float around it.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and the [web-skills pack](https://github.com/lizy3yo/AI-Skill) for AI coding agents (see below).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # pricing + a contrast test for every drink theme
npm run lint && npm run typecheck && npm run build
```

Copy `.env.example` to `.env.local` and fill in what you need.

## AI skill pack

`AGENTS.md` and `CLAUDE.md` point coding agents at the web-skills pack. The pack is dev tooling, so it isn't committed here (`.claude/skills/` is gitignored). Install it on each machine:

```bash
# Claude Code (installs as a plugin, nothing lands in the repo)
/plugin marketplace add lizy3yo/AI-Skill
/plugin install web-skills@ai-skill

# or copy it into .claude/skills/ for other agents
git clone --depth 1 https://github.com/lizy3yo/AI-Skill /tmp/ai-skill && cp -r /tmp/ai-skill/skills .claude/skills
```

## Where things live

| Path | What |
|---|---|
| `lib/site.ts` | Brand name, tagline, nav |
| `lib/drinks.ts` | Every drink: copy, price (cents), theme colours, cup art, floating ingredients, sourcing story |
| `lib/pricing.ts` | Sizes, milks, sweetness and the one price function |
| `lib/bag.ts` | Bag store (`useSyncExternalStore` + `localStorage`) |
| `lib/actions/newsletter.ts` | Newsletter Server Action (zod, optional webhook) |
| `components/showcase/` | The hero carousel and the build-your-cup panel (client) |
| `components/sections/` | Menu (the lineup), Ingredients (sourcing), Footer with newsletter (server) |
| `components/art/` | SVG cup and ingredient illustrations (stand-ins for product photos) |
| `app/globals.css` | Tokens, registered theme properties, slide choreography, reduced motion |

## Swapping in real product photos

The cups are vector stand-ins. To use real renders, add a transparent image per drink (same framing for all six) and render it with `next/image` inside `components/art/cup.tsx`. See the pack's `immersive-showcase/references/assets.md` for the generation brief.

## Not built yet

- **Checkout.** The bag works and persists, but payment isn't connected (see the pack's `integrations` skill).
- **Newsletter storage.** Signups are validated; set `NEWSLETTER_WEBHOOK_URL` to send them to your provider.
