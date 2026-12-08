# NEST — accompanies every child's growth

A production-oriented Persian RTL SaaS ecosystem for kindergarten management, built with Next.js App Router, PostgreSQL, Drizzle ORM, Tailwind CSS, and Vazirmatn.

## Product experiences

- `/` and `/admin` — desktop administration dashboard. Use `?view=children`, `?view=attendance`, `?view=reports`, `?view=finance`, `?view=design`, and the other sidebar destinations.
- `/parent` — mobile-first family experience: focused home, child switcher, growth journey, daily reports, digital memory book, chat, invoices, events, meeting booking, safe pickup, transport, health, and privacy.
- `/teacher` — mobile-first teacher workspace: live classroom roster, quick and bulk attendance, meal/sleep/hygiene/activity recording, offline report drafts, tasks, photos, incidents, learning plans, messages, and shifts.
- `/login` — splash, phone login, OTP, role selection, family onboarding, and child setup.

## Demo credentials

- OTP: `1234`
- Safe pickup code: `4826`
- Payment flow is explicitly marked as a demo and does not move real money.

## Shared data and workflows

All experiences read the same PostgreSQL records through `getNestData()`. Mutations are handled by `POST /api/nest` and persisted with Drizzle. Teacher meal, sleep, hygiene, and activity entries update one child-day report; the admin can review and publish that report, after which it is immediately available to the family.

Key API actions include `attendance`, `bulk-attendance`, `task`, `message`, `invoice-pay`, `report-status`, `report-update`, `report-upsert`, `quick-record`, `meal-record`, `enrollment`, `event-create`, `child-create`, `incident-create`, `incident-resolve`, `safe-pickup`, and `settings`.

## Design system

The in-product handbook is available at `/admin?view=design`. It documents brand foundations, color and typography tokens, component states, information architecture, primary flows, responsive wireframes, accessibility rules, and developer handoff specifications.

Shared primitives live in `src/components/ui.tsx`; global tokens and responsive behavior live in `src/app/globals.css`.

## Local development

1. Set `DATABASE_URL` in `.env`.
2. Run `npx drizzle-kit push`.
3. Run `npm run dev`.
4. Open `/` to seed realistic Persian sample data automatically.

## Validation

```bash
npx next typegen
npm exec tsc -- --noEmit --pretty false
npm run build
```
