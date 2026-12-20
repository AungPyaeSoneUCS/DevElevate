# Security Policy

Thanks for helping keep DevElevate safe.

## Supported versions

| Branch | Status |
| --- | --- |
| `main` | Supported — actively maintained |

## Reporting a vulnerability

Please **do not** open a public issue for a security problem. Email the maintainer privately at `aungpyaesone.ucsm@gmail.com` with:

- a clear description of the issue,
- steps to reproduce it,
- any proof of concept or screenshots,
- suggested remediation, if you have one.

You should receive an acknowledgement within a few days. Critical issues are prioritised and patched as soon as possible.

## Security model in v2

- Passwords are hashed with bcrypt; plaintext passwords are never stored.
- Sessions are random tokens stored in the database and sent as httpOnly, `SameSite=Lax` cookies.
- Protected pages and every admin API verify the session and role on the server.
- Write endpoints validate input with Zod and use prepared SQLite statements.
- The seeded admin password defaults to `Admin@12345`; **change it via `ADMIN_PASSWORD` before deploying anywhere public**.
- The SQLite file is excluded from Git and should live outside the public web root.

## Scope

Reports affecting authentication, authorisation, injection, session handling or data exposure are in scope. Reports about the default demo credentials alone are not considered vulnerabilities — they are documented and intended for local exploration.
