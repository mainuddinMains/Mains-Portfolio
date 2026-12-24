# Mains-Portfolio

Personal developer and research portfolio: software projects, work experience, AI/ML and HPC
research, conferences, skills, education and hobbies. All content is edited in **Sanity Studio**
at `/studio`, so no code changes are needed to update the site.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Sanity · Vitest · Vercel

## Getting started

Requires Node.js 24 (see `.nvmrc`). GitHub Codespaces sets this up automatically through the dev
container.

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

Without Sanity credentials the site still runs and builds, using placeholder content.

## Connecting Sanity

1. Create a project at <https://www.sanity.io/manage> and set `NEXT_PUBLIC_SANITY_PROJECT_ID`
   and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`.
2. Under **API → CORS origins**, add `http://localhost:3000` (plus your Codespace and
   production URLs) with **Allow credentials** checked.
3. Restart `npm run dev`, open `/studio` and log in. Only invited project members can edit.

Published content appears on the site within about a minute. For faster updates, add a Sanity
webhook that POSTs `{ _type }` to `/api/revalidate`, signed with `SANITY_REVALIDATE_SECRET`.

## Environment variables

All are optional (see `.env.example`); missing values never break the build. Never give a secret
a `NEXT_PUBLIC_` prefix.

| Variable                                                      | Purpose                                         |
| ------------------------------------------------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Sanity project and dataset                      |
| `NEXT_PUBLIC_SANITY_API_VERSION`                              | Sanity API version (default `2025-10-01`)       |
| `NEXT_PUBLIC_SITE_URL`                                        | Canonical site URL for metadata                 |
| `SANITY_API_READ_TOKEN`                                       | Viewer token, only for a private dataset        |
| `SANITY_REVALIDATE_SECRET`                                    | Signs the revalidation webhook                  |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`    | Contact form (via [Resend](https://resend.com)) |

## Commands

| Command          | Description                             |
| ---------------- | --------------------------------------- |
| `npm run dev`    | Start the dev server                    |
| `npm run build`  | Production build                        |
| `npm run check`  | Lint, typecheck, format check and tests |
| `npm run format` | Format with Prettier                    |

## Architecture

Pages read content only through `src/lib/content`, which returns the CMS-agnostic types in
`src/domain/content.ts`. Sanity sits behind a `ContentRepository` interface, so the CMS can be
replaced without changing any UI code. See `CLAUDE.md` for structure and conventions.

## Deployment

Vercel deploys `main` to production and creates previews for other branches. Set the environment
variables above in Vercel and add the production URL to Sanity CORS origins. GitHub Actions runs
lint, typecheck, tests and a build on pull requests and on pushes to `main` and `dev`.
