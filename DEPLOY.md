# Make NEST public — deployment guide

## Why do others see `403 Forbidden / Unable to resume sandbox`?

The `*.e2b.app` preview URL is a **private, temporary development sandbox**:

- It is locked to your session credentials (`with the credentials provided`).
- It sleeps/expires, so old links die.
- It is not a public host.

**Never share the sandbox URL.** Deploy the app to get a permanent public link like `https://your-app.vercel.app`.

An in-app Persian guide is also available at **`/publish`**.

## Option A — Public demo (no database, fastest)

The app runs fully in **demo mode** when `DATABASE_URL` is not set: all pages, buttons, and flows work with sample data kept in memory.

1. Push this project to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo (framework auto-detected as Next.js).
3. Deploy with **no environment variables**.
4. Share `https://your-app.vercel.app` — plus `/join`, `/share`, `/parent`, `/teacher`, `/admin`.

Limitation: changes are not saved permanently and share links (`/s/TOKEN`) live only on one server instance. Fine for demos and design review.

## Option B — Full production (with database, recommended)

1. Create a free Postgres at [Neon](https://neon.tech) or [Supabase](https://supabase.com) and copy the connection string.
2. In Vercel → Project → **Settings → Environment Variables**, add:
   - `DATABASE_URL` = your Postgres connection string
   - `NEXT_PUBLIC_APP_URL` = `https://your-app.vercel.app` (your real URL)
3. Redeploy.
4. From your own machine, create the tables once against the production DB:

   ```bash
   DATABASE_URL='...' npx drizzle-kit push --force
   ```

5. Open the live URL in an Incognito window to verify it works logged-out, then share it.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | No | Postgres connection string. If empty → demo mode. |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public base URL used when building share links. |

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `403 / Unable to resume sandbox` | Shared a private sandbox URL | Deploy to Vercel; share the `vercel.app` URL |
| `500` or `DATABASE_URL is required` (old builds) | Missing env handling | Redeploy latest code — demo fallback is built in |
| Changes don't persist | Demo mode without DB | Expected; add `DATABASE_URL` for persistence |
| Share link `/s/TOKEN` doesn't open on another phone | Demo-mode links are per-instance | Use live mode with a database |

## Verify before sharing

- [ ] Open the public URL in Incognito — no login wall
- [ ] Visit `/join`, `/share`, `/login` once yourself
- [ ] Copy the short link from **Share Center** (`/share`), not the sandbox URL
