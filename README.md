<div align="center">

<img src="docs/header.svg" alt="DevElevate — Learn. Build. Ship. Repeat." width="100%" />

[![Next.js](https://img.shields.io/badge/Next.js-15.5.31-000000?logo=next.js&logoColor=white&style=for-the-badge)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white&style=for-the-badge)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white&style=for-the-badge)](https://tailwindcss.com)
[![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white&style=for-the-badge)](https://www.sqlite.org)
[![CI](https://img.shields.io/badge/CI-passing-22C55E?logo=githubactions&logoColor=white&style=for-the-badge)](.github/workflows/ci.yml)
[![License: CC0 1.0](https://img.shields.io/badge/License-CC0%201.0-22C55E?style=for-the-badge)](LICENSE)

**One Next.js app. One SQLite file. Zero infrastructure drama.**

</div>

---

## Why DevElevate

DevElevate turns a noisy learning journey into a tight loop: pick a roadmap, read a short note, test yourself, ask the community, and watch your progress move.

Everything runs from a single App Router project. There is no separate API server, no external database service, and no AI key to configure. SQLite is created and seeded on first boot, so `npm run dev` is enough to get going.

> **Before you share it:** the seeded admin password is meant for local exploration. Override it with `ADMIN_PASSWORD` on any public deployment.

## What's inside

| Area | What you get |
| --- | --- |
| 🎯 **Roadmaps** | Role-based paths broken into stages and topics. Expand in place or open a full view. |
| 📝 **Notes** | A clean, category-driven library with readable articles and related reading. |
| 🧠 **Quizzes** | Short multiple-choice checks with instant scoring, explanations and attempt history. |
| 💬 **Community** | Ask questions, answer threads and tag discussions. Authors and admins can moderate. |
| 📊 **Dashboard** | Average score, recent attempts, community activity and next-step suggestions. |
| 👤 **Account** | Edit your profile, change your password and send feedback from Settings. |
| 🛠️ **Admin console** | Manage users, publish content, moderate discussions and tune site settings. |

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router) | Server components, route handlers and one deployment target. |
| Language | TypeScript (strict) | Safer refactors and typed database rows. |
| Styling | Tailwind CSS + shared UI classes | One consistent design language across every page. |
| Database | SQLite via `better-sqlite3` | Fast local reads, simple writes, no service to babysit. |
| Auth | bcryptjs + DB-backed sessions | Hashed passwords and httpOnly cookies. |
| Validation | Zod | Every write endpoint checks input before touching the database. |
| Icons | lucide-react | Lightweight, consistent iconography. |

## Run it locally

Requires **Node.js 20+** and npm.

```bash
git clone https://github.com/AungPyaeSoneUCS/DevElevate.git
cd DevElevate
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first start creates `data/develevate.db` and seeds notes, roadmaps, quizzes, discussions and accounts.

Verify a production build any time:

```bash
npm run typecheck
npm run build
npm start
```

Stop `npm run dev` before running `npm run build`. Both commands write to `.next`; running them at the same time can corrupt the local build output and cause `MODULE_NOT_FOUND` or `500` errors until `.next` is removed and rebuilt.

## Sign in

| Role | Username | Password | Use |
| --- | --- | --- | --- |
| Admin | `AungPyaeSoneUCS` | `Admin@12345` | Full admin console access. |
| Member | `demo` | `Demo@12345` | Explore the normal learner experience. |

Username or email both work. Click **Use** beside a demo account on the login page to fill the exact credentials automatically. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ADMIN_EMAIL` to change the seeded admin on a fresh database; an explicitly set `ADMIN_PASSWORD` also updates an existing admin on the next start. A password changed under **Settings → Password** is otherwise preserved across restarts.

### Can't sign in?

The login API and SQLite seeding are working. If the login page looks stale, an old Vite service worker is serving cached files. DevElevate now unregisters leftover service workers and clears legacy caches on load. To reset manually:

1. Open DevTools → **Application → Service Workers** → **Unregister**.
2. Open DevTools → **Application → Clear storage** → **Clear site data**.
3. Hard reload with `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (macOS).
4. Sign in with `AungPyaeSoneUCS` / `Admin@12345`.

A `GET /sw.js 404` in the network tab came from that old worker; the cleanup removes it.

## How it fits together

### Project structure

```mermaid
flowchart LR
  Root["repo root"] --> App["app/"]
  Root --> Components["components/"]
  Root --> Lib["lib/"]
  Root --> Middleware["middleware.ts"]
  Root --> Docs["docs/header.svg"]

  App --> Pages["(auth) + (app) + admin"]
  App --> API["api/ route handlers"]
  Pages --> Shell["AppShell"]
  Components --> UI["ui.tsx + feature components"]

  Lib --> Data["db.ts · seed.ts · queries.ts"]
  Lib --> Core["auth.ts · api.ts · settings.ts · types.ts"]
  Data --> DB[("data/develevate.db")]
  Middleware --> Pages
```

<details>
<summary><strong>Compact directory tree</strong></summary>

```text
app/
  page.tsx                 Landing page
  (auth)/                  Login and register
  (app)/                   Authenticated workspace
    dashboard/             Progress overview
    learn/                 Roadmaps and details
    notes/                 Notes library and articles
    quizzes/               Quiz list and runner
    community/             Discussions and threads
    profile/               Profile editing
    settings/              Password and feedback
  admin/                   Users, content, community, messages, settings
  api/                     Auth, content and admin route handlers
components/
  layout/AppShell.tsx      Shared shell and navigation
  auth/ community/ quizzes/ admin/ account/
  ui.tsx                   Shared cards, buttons, avatars and headers
lib/
  db.ts seed.ts queries.ts auth.ts api.ts settings.ts types.ts utils.ts
docs/header.svg            Animated README header
middleware.ts              Lightweight cookie guard
tailwind.config.ts         Design tokens
```

</details>

### Data flow

```mermaid
flowchart TD
  Browser["Browser"] -->|"HTTP request"| Middleware["middleware.ts<br/>cookie presence"]
  Middleware --> Protected{"Protected route?"}

  Protected -->|"yes"| Guard["requireUser / requireAdmin<br/>server-side session check"]
  Protected -->|"no"| Public["Public page or API"]

  Cookie[("develevate_session<br/>httpOnly cookie")] --> Guard
  Guard -->|"invalid"| Login["Redirect to /login"]
  Guard -->|"valid"| Server["Server component or route handler"]
  Public --> Server

  Server --> Mode{"Read or write?"}
  Mode -->|"read"| Queries["lib/queries.ts"]
  Mode -->|"write"| Validate["Zod validation"]
  Validate --> Role{"Role allowed?"}
  Role -->|"yes"| Statement["Prepared SQLite statement"]
  Role -->|"no"| Denied["403 JSON error"]

  Queries --> DB[("SQLite<br/>data/develevate.db")]
  Statement --> DB
  DB --> Result["Rendered page or JSON response"]
  Result --> Browser
```

Reads go through typed query helpers. Writes validate first, check the role, then use prepared SQLite statements. Sessions live in the database and are referenced by an httpOnly, `SameSite=Lax` cookie.

## Admin console

Sign in as `AungPyaeSoneUCS`, then open **Admin console** from the sidebar.

| Section | What you can do |
| --- | --- |
| Overview | See members, content, discussions, messages and recent activity. |
| Users | Promote, demote or remove accounts. Your own role stays locked. |
| Content | Publish and delete notes and quizzes. |
| Community | Remove discussions and their answers. |
| Messages | Resolve, reopen or delete feedback. |
| Settings | Update identity, contact email, weekly goal and registration policy. |

Every admin route and admin API verifies the role on the server. Being signed in is not enough.

## API surface

All writes validate input with Zod and return JSON errors.

<details>
<summary><strong>Show all endpoints</strong></summary>

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create a member account |
| POST | `/api/auth/login` | Public | Start a session |
| POST | `/api/auth/logout` | Signed in | End the session |
| GET | `/api/auth/me` | Signed in | Current account |
| GET / POST | `/api/notes` | Public / admin | List or publish notes |
| GET / PATCH / DELETE | `/api/notes/[slug]` | Public / admin | Read or manage a note |
| GET / POST | `/api/quizzes` | Public / admin | List or publish quizzes |
| GET / DELETE | `/api/quizzes/[id]` | Public / admin | Read or delete a quiz |
| POST | `/api/quizzes/[id]/submit` | Signed in | Score an attempt |
| GET / POST | `/api/community` | Public read / signed-in write | List or create discussions |
| GET / DELETE | `/api/community/[id]` | Signed in | Read or delete a thread |
| POST | `/api/community/[id]/answers` | Signed in | Answer a thread |
| GET / POST | `/api/feedback` | Admin / public | List or send messages |
| PATCH / DELETE | `/api/feedback/[id]` | Admin | Manage messages |
| PATCH | `/api/profile` | Signed in | Edit profile |
| PATCH | `/api/profile/password` | Signed in | Change password |
| GET / PATCH / DELETE | `/api/admin/users/[id]` | Admin | Manage an account |
| GET | `/api/admin/stats` | Admin | Aggregate statistics |
| GET / PUT | `/api/admin/settings` | Admin | Site settings |

</details>

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates the production build. |
| `npm start` | Serves the production build. |
| `npm run typecheck` | Checks TypeScript without emitting files. |

## Environment

Copy the example file and override only what you need:

```bash
cp .env.example .env.local
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `ADMIN_USERNAME` | `AungPyaeSoneUCS` | Seeded admin username. |
| `ADMIN_PASSWORD` | `Admin@12345` | Seeded admin password. Change this in public. |
| `ADMIN_EMAIL` | `admin@develevate.local` | Seeded admin email. |
| `DATABASE_PATH` | `./data/develevate.db` | SQLite file location. |

The database and its WAL sidecars are ignored by Git. Delete `data/develevate.db` to return to the seed state.

## Deploy

SQLite writes to a local file, so choose a host with a persistent disk: a VPS, a container with a mounted volume, or a platform with persistent storage. A read-only serverless filesystem will not work. Set `ADMIN_PASSWORD` before the first boot and keep `data/` outside the public web root.

## Contribute

1. Pull the latest `main` before you start.
2. Keep changes focused and follow the patterns in `components/` and `lib/`.
3. Run `npm run typecheck` and `npm run build` before opening a PR.
4. Ship your work:

```bash
git add -A
git commit -m "Describe the change"
git push origin main
```

## License

Dedicated to the public domain under [CC0 1.0 Universal](LICENSE). Use it for personal or commercial projects, modify it and share it without attribution. No warranty is provided.

See also [SECURITY.md](SECURITY.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
