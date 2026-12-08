# Run AniGap locally

Use Node.js 24 and npm. From the repository root:

```sh
cd app
npm install
npm run dev
```

Open the local URL Vite prints. Use the bookmark beside a title to save it, then select **Saved** to filter the rankings. Saved titles stay in this browser.

```sh
npm run build
npm test
```

The production bundle is in `dist/`. Use `npm run preview` to serve it locally.

The ranking snapshot loads from the bundle. The browser attempts AniList enrichment in the background when its cache is missing or older than seven days. Missing or failed cover images display title initials. On a network that can reach AniList, `npm run enrich` refreshes `src/data/anilist.json`. The script logs unmatched titles and records their metadata as null.
