# Updating your portfolio

Everything on the site comes from the files in `content/`. Change them, save, and the page updates.
The design adapts by itself: counts, filters, charts, search and the sitemap are calculated from these files,
so adding things never breaks the layout.

**Golden rules**

1. Copy an existing item and edit it. That is always the safest way.
2. Keep the commas: every `{ ... }` item in a list ends with `},`.
3. Text goes inside double quotes `"like this"`. If your text contains a `"`, write it as `\"`.
4. Run `npm run build` before deploying. If you made a typo it tells you the file and line.

---

## Add a project — `content/projects.ts`

Paste this into the list (above `// ALL OTHER PROJECTS` to make it a large featured card, below it for the grid):

```ts
  {
    slug: "my-new-project",                 // lowercase, dashes, unique — becomes /projects/my-new-project
    title: "My New Project",
    tagline: "One punchy line about what it does",
    description:
      "Two or three sentences: what it does, who it is for, and how it is built.",
    highlights: [
      "A concrete result, with a number if you have a real one",
      "An interesting engineering decision",
      "Where it is deployed or who uses it",
    ],
    stack: ["Python", "FastAPI", "React"],
    category: "AI Agents & LLMs",           // see the list below
    year: 2027,
    repo: "https://github.com/preksha2166/my-new-project",
    links: [
      { label: "Live demo", href: "https://my-new-project.vercel.app" },
      { label: "Video", href: "https://youtu.be/..." },
    ],
    event: "Some Hackathon 2027",           // optional
    team: "Co-built with Chirag Patankar",  // optional
    featured: true,                         // optional: big card at the top
    metric: { value: "0.92", label: "F1 score" }, // optional: badge on the card
    image: "/projects/my-new-project.webp", // optional: screenshot (see below)
  },
```

**Categories** (pick one, spelled exactly): `"AI Agents & LLMs"`, `"RAG & Search"`, `"Machine Learning"`,
`"Data Science"`, `"Full-Stack & Web"`, `"Security"`, `"Developer Tools"`.
Want a new category? Add its name to `ProjectCategory` in `content/types.ts` and give it two colors in
`CATEGORY_COLORS` in `components/ProjectCover.tsx`.

**Screenshots:** save a 1440×900 screenshot of your app as `public/projects/<slug>.webp` (or `.png`/`.jpg`) and
set `image`. It is shown inside a browser-window frame. Without a screenshot, a unique cover is drawn for you.

**Order:** projects appear in the order they are listed. Featured ones appear first as large cards.

---

## Add a certification — `content/certifications.ts`

```ts
  { title: "AWS Certified Machine Learning", issuer: "Amazon Web Services", date: "2027-03", area: "Cloud", href: "https://verify-link" },
```

- `area` is one of: `"AI & ML"`, `"Data Science"`, `"Cloud"`, `"Security & Networking"`, `"Programming"`, `"Professional Skills"`.
- Add `highlight: true` to pin it to the top row (keep the top row to 3, 6 or 9 for a tidy grid).
- `href` (verification link) is optional.

---

## Add a skill — `content/skills.ts`

Add a word to any `skills: [ ... ]` list. To add a whole group:

```ts
  {
    name: "Cloud & MLOps",
    icon: "server",       // code, brain, bot, server, database, wrench, chart, shield
    skills: ["Docker", "Kubernetes"],
  },
```

The scrolling strip under the hero is the `marquee` list at the bottom of the same file.
The two charts in the Skills section are calculated from your projects, so they update themselves.

---

## Add a job, internship or degree — `content/experience.ts`

```ts
  {
    kind: "work",                 // "work", "education" or "leadership"
    title: "Machine Learning Engineer Intern",
    org: "Company Name",
    place: "Seattle, WA",
    start: "2027-06",
    end: "2027-09",               // leave out for "Present"
    points: [
      "What you built and the result.",
      "Another impact line.",
    ],
    tags: ["PyTorch", "RAG"],
  },
```

Put the newest at the top.

---

## Add a hackathon, award, talk or paper — `content/achievements.ts`

```ts
  { kind: "hackathon", title: "Some Hackathon 2027 — 1st place", detail: "What you built in one line.", date: "2027-02", project: "my-new-project" },
```

`kind` is one of `"hackathon"`, `"patent"`, `"research"`, `"talk"`, `"showcase"`, `"program"`.
`project` (optional) links the card to that project's page. Use `href` instead for an outside link.

---

## Change your bio, photo, headline — `content/profile.ts`

- `roles`: the rotating words in the hero.
- `availability`: the green pill at the top. Set it to `""` to hide it.
- `photo`: replace `public/images/preksha.jpg` with a new portrait (4:5 ratio, about 960×1200).
- `resumeUrl`: drop a PDF into `public/` (for example `public/Preksha_Dewoolkar_Resume.pdf`) and set
  `resumeUrl: "/Preksha_Dewoolkar_Resume.pdf"` to show a **Resume** button in the hero.
- `siteUrl`: your final website address (used for link previews and the sitemap).

---

## Add a social profile — `content/socials.ts`

```ts
  { platform: "devpost", label: "Devpost", handle: "@preksha2166", href: "https://devpost.com/preksha2166", blurb: "Hackathon submissions." },
```

Icons exist for: github, linkedin, kaggle, medium, x, reddit, leetcode, email, devpost, pypi.

---

## Live data (nothing to do)

GitHub contributions, LeetCode solved counts and your Medium articles refresh automatically about once an hour
on the deployed site. New Medium posts appear on their own.
