<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Ground Up: project rules

This site is built with the **web-skills** pack (github.com/lizy3yo/AI-Skill, v2.3.0), installed in `.claude/skills/` (gitignored: install it per machine, see README).
Before a task, read the matching `SKILL.md` from the table below. Project facts:

- **Stack:** Next.js 16.5 (App Router, Cache Components on), React 19.3, TypeScript strict, Tailwind v4, zod, Bricolage Grotesque (`opsz` + `wdth` axes: condensed heavy caps for display via `font-display`) + Instrument Serif (drink names, `font-serif`), Phosphor icons (per-icon imports from `@phosphor-icons/react/dist/csr/<Name>` in client files), Vitest.
- **Source of truth:** every drink (copy, price, theme, cup art, particles, sourcing story) lives in `lib/drinks.ts`; brand name and nav in `lib/site.ts`. Prices are cents (`lib/pricing.ts`).
- **Theme:** the active drink writes `--bg`, `--bg-2`, `--ink`, `--pop`, `--on-pop` on `<html>`; use `bg-theme`, `text-theme-ink`, `bg-pop`, `text-on-pop`. Static sections use `canvas*` / `night*` tokens. No raw hex in UI components.
- **Client boundary:** only `components/showcase/*`, `components/bag/bag.tsx`, `components/mobile-nav.tsx` and the newsletter form are client components.
- **Checks before calling anything done:** `npm run typecheck`, `npm run lint`, `npm test` (includes a contrast test for every theme), `npm run build`, then look at 375px and 1280px.

## How to use this pack
Each folder under `.claude/skills/` is a skill: a `SKILL.md` (rules + workflow) and optional `references/` (details, opened only when the SKILL.md table points to them).
Read the matching `SKILL.md` before working on a task. **Planning a feature or a whole site? Start with `system-design`**: it walks the layers and points to the right skill for each.

### Plan and build
| Task | Read |
|---|---|
| Planning a feature or site end to end, architecture choices, config/secrets, cost | `.claude/skills/system-design/SKILL.md` |
| New project, any code change, folder structure, Git/Vercel workflow, short-code rule | `.claude/skills/nextjs-stack/SKILL.md` |

### Backend
| Task | Read |
|---|---|
| Tables, indexes, migrations, N+1 queries, transactions, connection pooling | `.claude/skills/database-design/SKILL.md` |
| Server Actions vs API routes, REST conventions, errors, pagination, versioning, rate limits, webhooks | `.claude/skills/api-design/SKILL.md` |
| Timeouts, retries, idempotency, graceful degradation, error handling | `.claude/skills/resilience/SKILL.md` |
| Slow work, queues, batch processing, cron/schedules, backpressure | `.claude/skills/background-jobs/SKILL.md` |
| HTTP/CDN/Next.js/Redis caching and invalidation | `.claude/skills/caching/SKILL.md` |
| Live updates, WebSockets, SSE, presence, notifications, chat | `.claude/skills/realtime/SKILL.md` |
| Logging, metrics, tracing, error tracking, health checks, alerts | `.claude/skills/observability/SKILL.md` |
| Logins, roles, portals, "users only see their own data", secure downloads | `.claude/skills/auth-data-isolation/SKILL.md` |

### Frontend
| Task | Read |
|---|---|
| Colors, fonts, icons, layout, responsive, animation, niche styling, UI states | `.claude/skills/design-system/SKILL.md` |
| Hierarchy, UX laws, landing-page hero composition, "looks flat / cluttered / AI-made", design critique | `.claude/skills/ui-ux-design/SKILL.md` |
| Core Web Vitals, bundle size, code splitting, images, fonts, slow pages | `.claude/skills/frontend-performance/SKILL.md` |
| Server vs client state, optimistic updates, URL state, offline-first, sync | `.claude/skills/state-and-offline/SKILL.md` |
| Keyboard, screen readers, ARIA, contrast, accessible forms and components | `.claude/skills/accessibility/SKILL.md` |
| Landing pages, funnels, lead forms, CTAs, copy, conversion tracking | `.claude/skills/landing-pages-cro/SKILL.md` |
| Product showcase that recolours per item, swipe/drag carousels, floating ingredients, rebuilding a site from a reference video | `.claude/skills/immersive-showcase/SKILL.md` |

### Cross-cutting
| Task | Read |
|---|---|
| OWASP, validation, XSS/CSRF/CORS, headers, secrets, dependencies | `.claude/skills/security/SKILL.md` |
| Unit, integration, e2e, load tests | `.claude/skills/testing/SKILL.md` |
| CI/CD, environments, migrations on deploy, rollback, feature flags, backups, cost | `.claude/skills/deployment/SKILL.md` |
| Personal data, consent, retention, export/delete requests, PII in logs | `.claude/skills/privacy-compliance/SKILL.md` |
| Payments, email, file uploads, search, maps, AI features, CMS | `.claude/skills/integrations/SKILL.md` |
| "Ship it", "go live", "ready to launch?", pre-deploy QA | `.claude/skills/ship-checklist/SKILL.md` |

## Principles
1. **Measure before optimizing.** Find the slow or costly part with data, then fix that part.
2. **Design for the failure case**, not just the happy path: timeouts, retries, empty data, a dependency that's down.
3. **Make the slow thing asynchronous.** Users shouldn't wait on email, reports, imports or third-party calls.
4. **Never trust client input.** Validate on the server; take identity from the session, never from the request.
5. **Prefer boring, proven tech.** Postgres, plain HTTP, the platform's built-ins. Add new tools only for a clear need.
6. **Build in layers:** make it work, make it correct, then make it fast.
7. **Every piece of data has one owner** (its source of truth). Caches, search indexes and client state are copies.

## Always-on rules
1. **Shortest correct code.** If two versions do the same thing, write the shorter one: skip → platform → installed package → one line → minimum (`.claude/skills/nextjs-stack/references/short-code.md`). Short must stay readable. Never cut validation, auth, error handling or accessibility.
2. **Follow the existing project.** Its stack, structure and design win over this pack's defaults. Don't rebuild what works.
3. **Verify before using an API.** Check installed versions in `package.json`. Never invent functions or options; mark unsure lines `// verify:`.
4. **Authorization lives with the data.** Every query for user-owned data is scoped to the signed-in user on the server. Proxy/middleware alone is never enough.
5. **Design with intent.** One main color + one neutral + one accent, one icon set, no generic "AI template" look. Every UI has loading, empty and error states.
6. **Mobile first.** Check every UI change at 375px and 1280px.
7. **Small diffs, then prove it.** Build passes, page checked on localhost; say what wasn't verified.
8. **Ask when unclear** instead of guessing. Ask before anything that can't be undone (deploys, deletes, migrations on production data, sending messages).
