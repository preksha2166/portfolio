# Preksha Dewoolkar — Portfolio

[![CI](https://github.com/preksha2166/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/preksha2166/portfolio/actions/workflows/ci.yml)

Personal portfolio for AI / ML / Forward Deployed Engineer roles.
Next.js 16 · React 19 · Tailwind CSS 4 · Motion · deployed on Vercel.

**Live site: [prekshadewoolkar.vercel.app](https://prekshadewoolkar.vercel.app)**

- **Every word on the site lives in [`/content`](content/).** You never need to touch the components to add a project, a skill, a certificate or a job.
- **Live numbers** (GitHub contributions, LeetCode, Medium articles) are fetched on the server and refreshed every hour, with a saved snapshot as a fallback, so the page never breaks if a service is down.
- **Every project gets its own page** at `/projects/<slug>`, its own entry in the Ctrl/⌘ K search, the sitemap and the charts, automatically.

---

## Run it on your computer

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Edits to files in `/content` show up instantly.

Before you deploy, make sure these pass (the build catches typos in the content files). CI runs the same three on every push and PR:

```powershell
npm run lint
npm run typecheck
npm run build
```

---

## How to update the site (no design skills needed)

Full step-by-step guide with copy-paste templates: **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)**.

| I want to…                          | Edit this file                 |
| ----------------------------------- | ------------------------------ |
| Add / change a project              | `content/projects.ts`          |
| Add a skill or a skill group        | `content/skills.ts`            |
| Add a certification                 | `content/certifications.ts`    |
| Add a job, internship or degree     | `content/experience.ts`        |
| Add a hackathon, talk, paper, award | `content/achievements.ts`      |
| Change my bio, headline, photo      | `content/profile.ts`           |
| Add / change a social profile       | `content/socials.ts`           |

The layout adapts on its own: counters, filter chips, charts, the command menu and the sitemap are all computed from these files.

---

## Deploy on Vercel

**Option A — GitHub (recommended, auto-deploys on every push)**

1. Create an empty repository on GitHub (e.g. `portfolio`) and push this folder to it.
2. Go to https://vercel.com/new, sign in with GitHub, pick the repository, press **Deploy**. No settings to change.
3. Every `git push` after that redeploys the site automatically.

**Option B — straight from this folder**

```powershell
npx vercel login
```

```powershell
npx vercel --prod
```

After the first deploy, set `siteUrl` in `content/profile.ts` to your real URL (for example `https://prekshadewoolkar.vercel.app`) so social-share previews and the sitemap use it.

### Optional: receive contact-form messages in your inbox

Without setup, the contact form opens the visitor's own email app with the message pre-filled (nothing is lost).
To get messages delivered directly:

1. Create a free account at https://resend.com and copy an API key.
2. In Vercel → your project → **Settings → Environment Variables**, add
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO` = `officialpreksha2166@gmail.com`
3. Redeploy.

### Optional: higher GitHub rate limit

Add `GITHUB_TOKEN` (a fine-grained token with no permissions) as an environment variable. Not required.

---

## Project structure

```
content/        ← everything you edit
  profile.ts  projects.ts  skills.ts  certifications.ts
  experience.ts  achievements.ts  socials.ts
  snapshot.ts   (fallback data for live stats — no need to edit)
  types.ts      (field definitions — tells you if you make a typo)
app/            pages, social-share image, icons, sitemap, contact API
components/     sections of the page
lib/live.ts     live GitHub / LeetCode / Medium fetching with caching
public/         photo (images/) and project screenshots (projects/)
```

## License

The code is [MIT](LICENSE): reuse the components, layout and data loading freely. My personal content (everything in `content/` except `types.ts`, and the images in `public/`) is not part of that license, so please replace it with your own.
