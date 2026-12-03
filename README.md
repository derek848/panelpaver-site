# panelpaver.com

The website for PanelPaver: a Next.js site with an AI agent that answers questions about the project, and an updates feed built from GitHub activity.

## What's here

| Path | What it does |
| --- | --- |
| `site.config.ts` | **Edit this first.** Name, tagline, description, GitHub repo, notes for the agent. |
| `app/page.tsx` | Homepage |
| `app/agent/` + `app/api/agent/` | Chat page and the server route that calls Claude (API key stays server-side) |
| `app/updates/` | Releases and merged PRs from GitHub, refreshed hourly, plus `/updates/rss.xml` |
| `lib/github.ts` | GitHub API helpers (README, issues, releases, PRs) |
| `lib/rate-limit.ts` | Per-IP limit on the agent (10 requests per minute) |

## Run locally

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

## Deploy on Vercel

1. Push this folder to a new GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo. The defaults work.
3. Under **Settings → Environment Variables**, add `ANTHROPIC_API_KEY` (and `GITHUB_TOKEN` if you want higher GitHub rate limits).
4. Under **Settings → Domains**, add `panelpaver.com` and `www.panelpaver.com`.

## Point panelpaver.com at Vercel (GoDaddy DNS)

In GoDaddy, go to **Domain → DNS** and use the exact values Vercel shows on its Domains page. They are usually:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | `76.76.21.21` |
| CNAME | www | `cname.vercel-dns.com` |

Remove any existing `@` A records or `www` records that point to GoDaddy's website builder or parking page, and turn off the GoDaddy website builder. DNS changes usually take effect within an hour.

## Next steps

- Use durable rate limiting (Upstash Redis or Vercel Firewall) once traffic grows.
- Add an `/blog` section in MDX for longer write-ups.
- Add an email digest, for example a weekly GitHub Action that drafts a summary with Claude and sends it through Buttondown or Resend.
