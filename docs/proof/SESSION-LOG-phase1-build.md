# AniGap Phase 1 build session

## 2026-12-08 UTC

Built the Vite and React SPA from the Phase 1 brief, the TierLab notes, and the existing AniGap design tokens. The 22-title snapshot powers rankings with search, source sorts and direction filters, per-title breakdowns, methodology and sources, and a browser watchlist. Anime Trending Week 8 is the older snapshot. The app uses missing-rank proxies for the calculation and keeps display ranks separate.

Used the installed AWS Amplify skill and its getting-started, core app, backend start, overview, local database, auth configuration and migration references. The workspace model configuration is `gpt-6.2-sol`. The requested standalone CLI was `codex-cli 0.174.0`. A fresh `~/.local/bin/codex exec --ephemeral --skip-git-repo-check --sandbox read-only -m gpt-6.2-sol` scoring review with stdin from `/dev/null` exited 1 with `Error: failed to initialize in-process app-server client: Read-only file system (os error 30)`. The active Codex session completed the implementation and ran verification directly in the VM.

### Amplify local init

Ran from the repository root. Disabled command telemetry and instance metadata lookup.

```text
$ ~/.local/bin/aws --version
aws-cli/2.43.4 Python/3.14.10 Linux/7.0.0-44-generic exe/x86_64.ubuntu.24
$ AWS_AMPLIFY_TELEMETRY=0 AWS_EC2_METADATA_DISABLED=true ~/.local/bin/aws amplifygen3 local init </dev/null
Using an AI coding agent? Install the Amplify Gen 3 skill so the agent knows the Gen 3 commands and config:
  aws agent-toolkit add-skill --skill-name aws-amplify
{"ok": true, "data": {"app": "aws-amplify-ideas", "type": "frontend-only", "config": "amplify.jsonc (created)", "path": "/home/hatch/workspace/bounty/aws-amplify-ideas"}, "warnings": ["This folder has no app (no package.json or index.html), so 'aws amplifygen3 deploy' will fail until you add one and run 'aws amplifygen3 local init' again."]}
exit=0
```

Local init succeeded without AWS credentials and defaulted to frontend-only. The generated config was patched to point at `app/` and to enable the Gen 3 backend and Better Auth. The SQL migration declares the three public-schema tables and their grants and row-level security policies. The database, migration, auth and generated Data API remain unverified on a running Amplify stack. Docker and Finch were unavailable. This session used no AWS credentials and made no cloud deployments or account changes.

### AniList prefill

Ran once from `app/`. Node’s fetch failed on the first title and did not expose an HTTP status in this run. The previously reported proxy denial remains consistent with this result. The bundled JSON remains valid with an empty metadata map. No ranking sources were scraped.

```text
$ npm run enrich

> anigap@1.0.0 enrich
> node --use-env-proxy scripts/enrich-anilist.mjs

Stopped at "Blue Box Season 2": fetch failed

Bundled AniList metadata: 0/22 titles.
exit=1
```

The runtime and prefill paths share the same GraphQL client. A mocked check verified the request and season filter, successful title matching, rejection of a different returned title, a missing result and handling of a 403. Real enrichment remains unverified on a network that can reach AniList.

### Verification

Node `v24.22.1` and npm `10.9.4`. The registry install failed with `EPERM`. The escalation tool returned `Rejected("approval request failed")`, and an npm offline install could not resolve the packages. Verification used workspace-installed packages linked into the ignored `app/node_modules/` directory. Top-level versions matched the manifest. A fresh registry install and generated npm lockfile are unverified.

Final command runs from `app/`:

```text
$ npm run build
vite v8.3.7 building client environment for production...
✓ 22 modules transformed.
dist/index.html                   0.56 kB │ gzip:  0.35 kB
dist/assets/index-MELanqML.css   10.38 kB │ gzip:  2.94 kB
dist/assets/index-DNsw3sQp.js   239.74 kB │ gzip: 75.71 kB
✓ built in 1.67s
exit=0

$ npm test
RUN  v5.1.0
Test Files  1 passed (1)
     Tests  7 passed (7)
  Duration  931ms
exit=0
```

- A production-bundle DOM smoke check passed for offline AniList fallback, placeholder covers, the 22-title list, source sort, direction filter, search, title detail, watchlist storage and removal, and methodology.
- Static checks confirmed the Amplify config, production assets and text color pairings. The lowest contrast among the checked normal text colors and page surfaces was 5.71:1.
- Chromium launch was blocked first by the managed browser’s required WebGL domain policy and then by `shutdown: Operation not permitted (1)` in the installed Chrome for Testing headless shell. The responsive widths and keyboard behavior remain unverified in a real browser.
- Git reported `fatal: not a git repository (or any parent up to mount point /home)`. Deliverables, including the bundled AniList JSON, are present as workspace files.

## Independent verification addendum (subagent, 2026-12-08 ~00:43–00:46 JST)

### Fresh registry install — VERIFIED (supersedes "unverified" above)

`npm install` with the egress proxy flags, a cache on the home disk, and `--legacy-peer-deps` succeeded: **exit 0, 38 packages added in 9s**, react/react-dom 19.3.1, vite 8.3.7, vitest 5.1.0 — exactly the package.json pins. A `package-lock.json` (39,542 bytes) was generated and copied into `app/`. Plain `npm install` (no flags) still fails on npm 10.9.4 with `Cannot read properties of null (reading 'edgesOut')` — an arborist crash on this tree (vitest 5.x peer graph); `--legacy-peer-deps` is the workaround. The registry itself is reachable via the proxy: curl returned 200 for react/vite/vitest metadata and tarballs, and npm fetched 200s. The earlier install failures were downstream of `/tmp`: the tmpfs is 512 MB and 100% full (largest entries `/tmp/aws` 287 MB, `awscliv2.zip` 77 MB — not this project's), so any npm run with the project or cache on `/tmp` fails (ENOSPC / TAR_ENTRY_ERROR / silent exit 1). Moving both to the home disk (83 GB free) fixed it.

### Build + test from the fresh install — PASS

From a repo-shaped copy (`app/` + `design-system/` side by side) with the real installed packages:

```text
$ npm run build
dist/index.html                   0.56 kB │ gzip:  0.35 kB
dist/assets/index-MELanqML.css   10.38 kB │ gzip:  2.94 kB
dist/assets/index-DNsw3sQp.js   239.74 kB │ gzip: 75.71 kB
✓ built in 1.03s
exit=0

$ npm test
Test Files  1 passed (1)
     Tests  7 passed (7)
  Duration  954ms
exit=0
```

Output bytes are identical to the symlinked-deps build. Re-ran in the real `app/` directory too: build exit 0 (1.10s), test 7/7 (938ms).

### Real-browser check — PASS (10/10)

Playwright 1.65.0 driving the stock Puppeteer Chrome 157.0.8103.50 (`--no-sandbox`) from the verifier's shell, serving the production `dist/`: ranking renders (22 titles), hero + Week 9/Week 8 labels, search narrows to Rayearth, detail page shows the 18-place split, methodology page renders, watchlist add persists to `anigap:watchlist:v1`, and no horizontal overflow at 375 / 768 / 1024 / 1440 px. The only console/request errors were external: Google Fonts and AniList GraphQL blocked from the VM egress (`ERR_TUNNEL_CONNECTION_FAILED` — the app falls back to system fonts and bundled data, as designed) and one `/favicon.ico` 404 (no favicon is shipped). No application JavaScript errors.

### Fixes applied during verification

- Added `"spa_fallback": "/index.html"` to `amplify.jsonc` (the skill's `core-routes.md` requires it for SPA deep links; it was missing).
- Copied the generated `package-lock.json` into `app/`.

### Corrections and notes

- Codex updated the package.json pins to the verified versions (react/react-dom 19.3.1, vite 8.3.7, vitest 5.1.0), so "top-level versions matched the manifest" is accurate as of the final files.
- `app/` is not self-contained: `src/styles.css` does `@import "../../design-system/anigap/tokens.css"`, so a build outside the repo tree fails with ENOENT (seen in the first fresh-install attempt). Amplify builds from the repo root, so this is fine for deploy, but the app cannot be built standalone.
- Seed spot-check: 22 titles, unique IDs, every title has an English title and at least one rank; Rayearth AC 24 / AT 6; Student Council has no AC rank.
- Still unverified: AniList enrichment on a network that can reach `graphql.anilist.co` (runtime fetch and prefill both blocked from this VM); deploy and the running backend (no AWS account exists — nothing was deployed, no credentials used); the repo still has no real git repository (empty `.git` directory only).
