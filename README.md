# Career OS · 2027

React + TypeScript learning dashboard with roadmap, six learning tracks, daily 15-minute sessions, focus timer, project milestones, interview log, communication exercises, weekly review and revision queue.

## Cross-device sync

Supabase Auth provides email/password sign-in. Postgres stores one JSON state document per authenticated user. Row Level Security restricts each row to `auth.uid() = user_id`. The browser caches data per user and debounces cloud saves. Never expose the Supabase service-role key in this frontend; only use the publishable/anon client key.

## One-time setup

1. Create a Supabase project at https://supabase.com/dashboard.
2. Run `supabase/migrations/202612140001_career_os_state.sql` in Supabase SQL Editor.
3. In Authentication → URL Configuration, set the Site URL to `https://raviw3.github.io/career-os-2027/` and add it to allowed redirect URLs.
4. In Project Settings → API, copy the Project URL and publishable/anon key.
5. In GitHub Settings → Secrets and variables → Actions, add repository secrets `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
6. In GitHub Settings → Pages, select GitHub Actions as the deployment source.
7. Run Actions → Deploy Career OS to GitHub Pages → Run workflow. Pushes to main also deploy.

## Local development

```bash
cp .env.example .env.local
# Populate both Supabase values
npm install
npm run dev
```

With email confirmation enabled in Supabase, verify your email before signing in. Use the same account on each device to access the same record.


## Deployment verification

The latest GitHub Actions run is triggered by commits to `main`. When the Supabase repository secrets are configured, the build injects the project URL and publishable key as Vite build-time environment variables. The app does not use a service-role key.
