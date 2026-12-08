# CODEX BRIEF — AniGap Phase 1 build (AWS Amplify Your Ideas)

**Project dir (repo root, will become github.com/starwingmaxx/anigap):** `~/workspace/bounty/aws-amplify-ideas/`
**App dir:** `~/workspace/bounty/aws-amplify-ideas/app/` (Vite + React SPA)
**Read first:** `~/workspace/bounty/aws-amplify-ideas/PLAN.md`, `~/workspace/bounty/aws-amplify-ideas/RECON.md`,
`~/workspace/bounty/aws-amplify-ideas/design-system/anigap/MASTER.md` (+ `tokens.css` / `tokens.json`),
the installed skill `~/.codex/skills/aws-amplify/SKILL.md` and its references `getting-started.md`, `core-app.md`, `backend-start.md`, `backend-overview.md`, `backend-database-local.md` (load the skill properly — it is the hackathon's required tool),
seed data `~/workspace/youtube-ranking/files/2026-12-05-fall2026-ranking-data.md`.

## What to build

**AniGap** — weekly anime gap radar, category `#daily-life-enhancement`. Ranks currently-airing Fall 2026 anime by the *divergence* between two public overseas ranking sources (Anime Corner weekly fan vote and Anime Trending weekly chart), enriched with AniList metadata. The gap score is the differentiator: no existing tracker publishes a cross-source divergence metric.

### Honest framing (do not overclaim)
- Both ranking sources are overseas fan votes. Do NOT label either as "Japanese domestic" anywhere in the UI, README, or code comments. The metric is **cross-source divergence**; the Japan-vs-world axis is a documented Phase 2 roadmap item (needs a Japanese domestic source added later, manual entry, no scraping).
- Show the source dates and the 1-week offset caveat in the UI (Anime Corner Week 9 = Nov 27–Dec 4, 2026; Anime Trending Week 8 = Nov 22–29, 2026).

### Gap score (implement exactly, document in code + README)
- Seed titles = union of Anime Corner Week 9 top 20 and Anime Trending Week 8 top 10, plus the extra cross-source rows from §3 of the seed file (Magic Knight Rayearth AC 24 / AT 6; Even the Student Council Has Its Holes! AC absent / AT 10; STEEL BALL RUN + Fool Night AT outside top 10).
- For a title present in both lists: `gap = |rankAC − rankAT|`.
- For a title missing from a list: use rank = (seed window edge + 1) for that list — AT missing → 11, AC missing → 21 — and flag the row as "outside top 10 / top 20" rather than a precise rank. Document this rule where the score is computed.
- `gapScore` 0–100 = `min(100, round(gap / 18 * 100))` (18 = largest observed divergence in the seed data). Direction: `ac-favoured` if rankAC < rankAT, `at-favoured` if rankAT < rankAC, `aligned` if gap ≤ 2.
- Sort the ranking by gapScore desc, then by best rank asc. Show per-title: gap score + bar, both ranks (or "outside top 10/20"), vote share (AC), prev-week movement arrow (AC data), trend arrow, AniList average score + popularity, genres, cover image.

### AniList enrichment (public GraphQL, no key) — VM egress is blocked, design around it
- **Verified 2026-12-08: `graphql.anilist.co` POST and `anilist.co` GET are both blocked from this VM's egress proxy ("Your request was blocked" / HTTP 403); Jikan (`api.jikan.moe`) also does not answer from here. Do NOT spend time retrying the VM route.**
- Implement enrichment as **runtime client-side fetch**: the app calls `https://graphql.anilist.co` from the visitor's browser on load (query by English title, `type: ANIME`, `season: FALL`, `seasonYear: 2026`; fields: id, titles, coverImage large, averageScore, popularity, genres, episodes, seasonYear), caches results in localStorage, and falls back silently to the bundled seed data when the API is unreachable (covers render as a styled fallback tile with the title's initials — never a broken image, never a crash).
- Keep `app/scripts/enrich-anilist.mjs` (same query, Node stdlib fetch) as the build-time pre-population script: run it once, record its outcome in `docs/proof/SESSION-LOG-phase1-build.md` (expected: blocked from this VM — the script must still be correct and runnable from an unblocked network), and commit whatever `app/src/data/anilist.json` it produces (possibly an empty-but-valid file with a note). If a title is not found, leave its AniList fields null and log it — never invent data.
- The app must work fully from the bundled seed data alone with no network. The AniList layer is enhancement only.

### UI (per design-system/anigap/MASTER.md — dark OLED, slate #0F172A, green accent #16A34A, Fira Code headings / Fira Sans body; tokens in tokens.css)
- Pages (single-page app with client-side routing or view state): (1) Gap ranking list (default, gap-sorted, with sort toggle: by gap / by AC rank / by AT rank; filter by direction; search by title); (2) Title detail (per-source breakdown, both ranks, vote share, trend, "why the gap" one-line read derived from the seed data's own notes — e.g. Rayearth's 18-place split — plus AniList stats); (3) Methodology + sources page (gap formula, source URLs + dates, 1-week offset caveat, missing-rank rule).
- Watchlist: localStorage-based for v1 (add/remove, persisted, shown as a filter). Signed-in watchlist via Amplify auth is a deploy-phase feature — say so in the README, do not fake auth.
- Responsive 375 / 768 / 1024 / 1440 px, no horizontal scroll. Accessibility: contrast ≥ 4.5:1, visible focus, keyboard navigable, `prefers-reduced-motion` respected, SVG icons only (no emoji as icons), alt text on covers.
- Header shows data week ("Fall 2026 · Week 9 / Week 8") and "last updated" date; stale-data note where a source week is older.

### Amplify Gen 3 scaffold (follow the installed aws-amplify skill, not guesswork)
- Scaffold per the skill: `amplify.jsonc`, backend config with managed Postgres tables `titles`, `weekly_scores` (one row per title per source per week), `watchlist` (per-user), Better Auth sign-in config, auto-generated Data API — all as config/code only.
- Try `aws amplifygen3 local init` (AWS CLI is at `~/.local/bin/aws`, v2.43.4) and record exactly what happens (it will likely need credentials — there are none; do NOT create an AWS account or enter any payment method). If local init cannot run without credentials, note that and keep the scaffold as files.
- **DO NOT deploy anything.** No AWS account exists yet. No `amplifygen3 deploy`, no backend create against a real account.

### Tests (must pass)
- Vitest unit tests for the gap-score computation (both-lists, missing-from-one-list, aligned, edge cases) and for the seed-data loader (every seeded title has EN title + at least one rank; no NaN scores).
- `npm run build` succeeds; `npm test` passes. Keep dependencies minimal (React + Vite + Vitest only; no extra UI frameworks — custom CSS from tokens.css).

### Deliverables in the repo
- `app/` — full app + `README.md` inside app (run instructions) + tests.
- Root `README.md` — what AniGap is, the gap-score definition, data sources + dates, how to run, cost ($0 on Amplify Basic), deploy steps for later, Japan-vs-world roadmap note.
- `docs/proof/SESSION-LOG-phase1-build.md` — append a dated session log: what you ran, what passed, what is still unverified (deploy), and the `amplifygen3 local init` outcome.
- Do NOT commit `node_modules`, `.env`, credentials, or the `~/workspace/youtube-ranking` source file itself (summarise the data in `app/src/data/seed.json` with source URLs + dates cited).

## Constraints
- Codex model: `gpt-6.2-sol` (pinned in ~/.codex/config.toml — do not switch). Use `~/.local/bin/codex` explicitly. Fresh `codex exec` sessions (a resumed session's sandbox is read-only — fix passes must be fresh execs). Redirect stdin from /dev/null. Use `apply_patch` ONLY for edits. Genuine revision passes, never byte-identical rewrites.
- No scraping of MAL / Anime Corner / Anime Trending pages. Only the public AniList GraphQL API + the already-collected TierLab notes file.
- No AWS account creation, no payment method, no deploy. No network calls that need credentials.
- Verify independently: after building, run `npm run build` and `npm test` yourself in the VM (not only inside Codex's sandbox) and report the exact results.
