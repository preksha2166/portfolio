# Portfolio promo video

An ~82-second video of the portfolio with no voiceover, built with [Remotion](https://www.remotion.dev) (React → MP4).
Every screen in it is a real capture of the site, so it stays honest and is easy to refresh when the site changes.

| File (in `out/`)                 | Size        | Use it on                                                     |
| -------------------------------- | ----------- | ------------------------------------------------------------- |
| `preksha-portfolio-16x9.mp4`     | 1920 × 1080 | X/Twitter, Reddit, YouTube (to embed in Medium), LinkedIn desktop |
| `preksha-portfolio-4x5.mp4`      | 1080 × 1350 | LinkedIn and X mobile feeds (takes up more of the screen)    |

The video has no audio track. Each platform's built-in music picker can add a track if you want one.

## Refresh it after the site changes

```powershell
cd ..; npm run build; npx next start -p 3211
```

In a second terminal, from this folder:

```powershell
npm run capture
```

```powershell
npm run render
```

`capture` takes new screenshots of the running site (Playwright + Chrome) and shrinks them into `public/img`.
`render` writes both MP4s to `out/`.

## Edit it

```powershell
npm run studio
```

That opens Remotion Studio, a timeline preview in the browser. The words and numbers live in:

- `src/scenes/Opening.tsx`: hook, intro, the site itself, about-me numbers
- `src/scenes/Features.tsx`: the 8 "what makes it advanced" scenes
- `src/scenes/Closing.tsx`: projects, motto, hackathons, the full-page scroll, outro
- `src/Main.tsx`: scene order, lengths and transitions

Project and passage counts are read from the site itself (`src/site.ts` imports `content/projects.ts` and `lib/search-index.ts`), so they stay right when you add a project. The project montage in `src/scenes/Closing.tsx` is a hand-picked list.

`node stills.mjs Landscape 500 900` renders single frames to `out/stills/` for a quick check.
