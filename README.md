# DevElevate

A focused learning and career platform built with **Next.js**, **TypeScript**, **Tailwind CSS** and **SQLite**.

DevElevate brings the parts of learning that actually matter into one calm workspace: role-based roadmaps, concise notes, short quizzes with feedback, a community forum, personal progress and an admin console. It is deliberately small — no external AI keys, no message queues, no separate frontend/backend deploy — just one Next.js app backed by a local SQLite database.

---

## Table of contents

- [What changed in v2](#what-changed-in-v2)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Accounts](#accounts)
- [Project structure](#project-structure)
- [Admin console](#admin-console)
- [API overview](#api-overview)
- [Scripts](#scripts)
- [Environment variables](#environment-variables)
- [Deployment notes](#deployment-notes)
- [Contributing](#contributing)
- [License](#license)

---

## What changed in v2

The previous version was a Vite SPA plus an Express/MongoDB server with a large number of overlapping features. It has been replaced by a single, focused Next.js application:

- Removed the nested `DevElevate/Client` and `DevElevate/Server` projects, their scripts and the old Vercel SPA rewrite config.
- Removed unused feature areas: calculator modes, coding contests/IDE, AI/Groq integrations, payments, resume tooling, video pages and duplicated legal components.
- Rebuilt the remaining core as App Router pages, route handlers and server components with one consistent design system.
- Replaced MongoDB with **SQLite** via `better-sqlite3`. The database is created and seeded automatically on first run.
- Standardised authentication: hashed passwords (bcrypt), database-backed sessions in httpOnly cookies, and server-side route guards.
- Set `AungPyaeSoneUCS` as the seeded administrator.

## Features

- **Landing page** — clear overview of the platform with live content counts.
- **Authentication** — register, sign in, sign out and change password. Registration can be disabled from the admin console.
- **Dashboard** — average quiz score, recent attempts, community activity and personalised suggestions.
- **Learning paths** — role-based roadmaps with stages and topics, expandable in place or opened as a full page.
- **Notes** — searchable-by-category library with readable article pages and related reading.
- **Quizzes** — multiple-choice quizzes with instant scoring, per-question explanations and attempt history.
- **Community** — ask questions, answer threads and tag discussions; authors and admins can remove posts.
- **Profile & settings** — edit username, email and bio, change password, and send feedback to the maintainer.
- **Admin console** — overview statistics, user roles, content publishing, community moderation, messages and site settings.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS with shared component classes |
| Database | SQLite (`better-sqlite3`), WAL mode |
| Auth | bcryptjs password hashing, DB-backed session cookies |
| Validation | Zod on every write endpoint |
| Icons | lucide-react |

## Quick start

Requirements: **Node.js 20+** and npm.

```bash
git clone https://github.com/AungPyaeSoneUCS/DevElevate.git
cd DevElevate
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On first start the app creates `data/develevate.db` and seeds it with sample notes, roadmaps, quizzes, discussions and accounts.

To verify a production build:

```bash
npm run typecheck
npm run build
npm start
```

## Accounts

| Role | Username | Password | Notes |
| --- | --- | --- | --- |
| Admin | `AungPyaeSoneUCS` | `Admin@12345` | Full admin console access. |
| Member | `demo` | `Demo@12345` | Normal account for exploring the member experience. |

You can sign in with either the username or the email address.

**Change the seeded admin password before exposing the app to others.** Set `ADMIN_PASSWORD` (and optionally `ADMIN_USERNAME` / `ADMIN_EMAIL`) and restart; the admin record is updated on every startup. Members can also change their own password from **Settings → Password**.

## Project structure

```text
app/
  page.tsx                 Landing page
  (auth)/                  Login and register pages
  (app)/                   Authenticated workspace
    dashboard/             Progress overview
    learn/                 Learning paths and detail pages
    notes/                 Notes library and article pages
    quizzes/               Quiz list and runner
    community/             Discussion list and threads
    profile/               Profile editing
    settings/              Password and contact forms
  admin/                   Admin console (users, content, community, messages, settings)
  api/                     Route handlers for auth, content and admin actions
components/
  layout/AppShell.tsx      Shared authenticated layout and navigation
  auth/                    Login/register form
  community/               Discussion forms
  quizzes/                 Interactive quiz runner
  admin/                   Admin tables and forms
  account/                 Profile, password and contact forms
  ui.tsx                   Shared cards, buttons, avatars and headers
lib/
  db.ts                    SQLite connection and schema bootstrap
  seed.ts                  Idempotent seed data and admin setup
  queries.ts               Typed read queries used by pages and APIs
  auth.ts                  Sessions, password helpers and route guards
  api.ts                   Request parsing and error helpers
  settings.ts              Site settings helpers
  types.ts                 Shared domain types
  utils.ts                 Client-safe formatting helpers
middleware.ts              Lightweight redirect guard for protected paths
tailwind.config.ts         Design tokens
```

## Admin console

Sign in as `AungPyaeSoneUCS` and open **Admin console** from the sidebar. The console provides:

- **Overview** — member, content, discussion and message counts plus recent activity.
- **Users** — promote or demote members and remove accounts (you cannot modify your own role).
- **Content** — publish and delete notes and quizzes.
- **Community** — remove discussions and their answers.
- **Messages** — resolve, reopen or delete feedback.
- **Settings** — site name/tagline, contact email, weekly goal, registration toggle and maintenance flag.

Only the seeded admin and accounts promoted to admin can reach these routes; both the layout and every admin API verify the role server-side.

## API overview

All writes validate input with Zod and return JSON errors. Session cookies are httpOnly and `SameSite=Lax`.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create a member account |
| POST | `/api/auth/login` | Public | Start a session |
| POST | `/api/auth/logout` | Signed in | End the session |
| GET | `/api/auth/me` | Signed in | Current account |
| GET/POST | `/api/notes` | Public / admin | List or publish notes |
| GET/PATCH/DELETE | `/api/notes/[slug]` | Public / admin | Read or manage a note |
| GET/POST | `/api/quizzes` | Public / admin | List or publish quizzes |
| GET/DELETE | `/api/quizzes/[id]` | Public / admin | Read or delete a quiz |
| POST | `/api/quizzes/[id]/submit` | Signed in | Score an attempt |
| GET/POST | `/api/community` | Public write: signed in | List or create discussions |
| GET/DELETE | `/api/community/[id]` | Signed in | Read or delete a thread |
| POST | `/api/community/[id]/answers` | Signed in | Answer a thread |
| GET/POST | `/api/feedback` | Admin / public | List or send messages |
| PATCH/DELETE | `/api/feedback/[id]` | Admin | Manage messages |
| PATCH | `/api/profile` | Signed in | Edit profile |
| PATCH | `/api/profile/password` | Signed in | Change password |
| GET/PATCH/DELETE | `/api/admin/users/[id]` | Admin | Manage an account |
| GET | `/api/admin/stats` | Admin | Aggregate statistics |
| GET/PUT | `/api/admin/settings` | Admin | Site settings |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Run TypeScript without emitting files |

## Environment variables

Copy `.env.example` to `.env.local` to override defaults:

```bash
cp .env.example .env.local
```

| Variable | Default | Description |
| --- | --- | --- |
| `ADMIN_USERNAME` | `AungPyaeSoneUCS` | Seeded administrator username |
| `ADMIN_PASSWORD` | `Admin@12345` | Seeded administrator password |
| `ADMIN_EMAIL` | `admin@develevate.local` | Seeded administrator email |
| `DATABASE_PATH` | `./data/develevate.db` | SQLite file location |

The database file and WAL sidecars are ignored by Git. Delete `data/develevate.db` to reset to the seed state.

## Deployment notes

SQLite writes to a local file, so deploy this on a host with a persistent disk (a VPS, container with a volume, or a platform with persistent storage). It is **not** a good fit for a purely serverless, read-only filesystem. Set the admin password environment variable before the first boot and keep `data/` outside the public web root.

## Contributing

1. Pull the latest `main` before starting work.
2. Keep changes focused and follow the existing component patterns in `components/` and `lib/`.
3. Run `npm run typecheck` and `npm run build` before opening a pull request.
4. Describe what changed and why in your PR.

## License

Released under the [MIT License](LICENSE). See also [SECURITY.md](SECURITY.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
