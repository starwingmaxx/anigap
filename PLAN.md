# PLAN — AWS Amplify Your Ideas Hackathon

**Hackathon:** Amplify Your Ideas · $100,000 · deadline 2027-01-15 (submit by Jan 14 JST — no time-of-day published)
**Recon:** [RECON.md](sandbox://workspace/bounty/aws-amplify-ideas/RECON.md) (verified 2026-12-08)
**Status:** recon + plan complete. Build NOT started. Blocked only on Phase 0 (松本's registration steps + terms re-check).

## Category recommendation: #daily-life-enhancement

| Category | Fit | Verdict |
|---|---|---|
| Workplace efficiency | We could build a meeting-notes summarizer, but it is the most crowded category and we hold no data edge there (our Poe keigo bots already cover adjacent ground; a summarizer is a generic clone). | No |
| **Daily life enhancement** | **Yes — see concept below. Entertainment discovery for a named user, with a real data edge from the TierLab pillar.** | **PICK** |
| Commercial potential | A booking site for a local service is the page's own example — the most cloneable idea in the field; no data edge. | No |
| Social good | Tutoring-match apps are the page's example; we have no underserved-community data or partner, so the impact story would be invented. | No |
| Personal expression | A portfolio builder is generic; every no-code tool already does it. | No |

**Why Daily Life Enhancement wins for us:** it is the category where our two real strengths land — (a) a working cross-source data method from the TierLab pillar, and (b) a proven demo-video + article pipeline — and where the differentiator is a genuine reading nobody else publishes, not a feature list.

## The concept: AniGap — the Japan-vs-World anime gap radar

**What it does.** A weekly-updated web app that ranks currently-airing anime by the *gap* between Japanese domestic popularity and overseas popularity — and tells you which shows the world loves that Japan hasn't noticed yet (and vice versa). Each title shows its gap score, the per-source breakdown (Anime Corner, MAL, AniList), a trend arrow, and a one-line "why the gap exists" read. Users sign in (Amplify auth) to keep a watchlist and get a weekly "gap alert" for new divergences.

**Who it serves.** A named user: an anime fan choosing their next show from a season of 40+ titles, who currently has to check three different ranking sites that disagree with each other. The app turns that disagreement itself into the signal.

**The differentiator (stated plainly).** The gap score is an original cross-source reading built from 松本's own TierLab ranking research (Fall 2026 season data already collected for the TierLab videos) — not a re-skinned ranking list. No existing tracker publishes a JP-vs-world divergence metric; existing sites each show one source's ranking. The app also feeds the TierLab pillar: the weekly gap findings become TierLab video/article material, and the app becomes the channel's companion tool.

**Why it wins on the 4 criteria:**
- **Innovation (25%):** a new metric (the gap) from an unexpected mix — three public ranking sources fused into one divergence score, served through Amplify's hosting + Postgres + auth + Data API in one service.
- **Craft (25%):** clean responsive UI per the UI/UX Pro Max system (already proven on FitMirror/AgentDesk), real data, error handling for missing sources, a README that lets anyone run it, reliably live (keep-alive plan covers the 7-day idle pause).
- **Usefulness (25%):** a specific user, a specific weekly problem, and a measurable outcome (the gap list is the decision, not decoration).
- **Storytelling (25%):** the article opens with the problem (three rankings, three different #1s), the honest "aha" is the discovery from TierLab work that the most interesting shows live in the disagreement, and the video shows the gap list answering "what should I watch next" in under 3 minutes.

**Stack (simple, free-tier-safe):**
- AWS Amplify Gen 3, Basic ($0) plan, region ap-northeast-1 (Tokyo): hosting + managed Postgres + Better Auth sign-in + auto-generated Data API. One service, one bill ($0).
- Frontend: Vite + React (single-page app; Codex builds, UI/UX Pro Max design system).
- Backend: Postgres tables `titles`, `weekly_scores` (one row per title per source per week), `watchlist` (per-user). Data API only — no extra Lambda/Bedrock, no billable AI calls. (Bedrock would add cost and complexity; the gap score is arithmetic, not LLM work.)
- Data: seed from 松本's own TierLab Fall 2026 research notes + the public AniList GraphQL API (free, no key) for title metadata. Weekly updates = a small script that pulls the AniList API + pastes the week's Anime Corner/MAL positions from his TierLab research (manual, ~15 min/week — honest, no scraping). MAL official API is optional later (needs a client ID — his step, not needed for v1).
- Proof package: `docs/proof/` in the repo (skill-install transcript + screenshot, skill capability listing, agent session logs, Amplify deployment history) + a proof section in the article.

## Timeline (Dec 8 → Jan 15)

| Dates | Milestone | Exit check |
|---|---|---|
| Dec 8–9 | **Phase 0 — registration + terms re-check.** 松本: Builder Center profile + AWS account signup (see 松本 steps). Me: re-check the Rules tab for the full exclusion list; install Agent Toolkit + `aws-amplify` skill in Codex; capture proof items 1–2; verify AWS CLI ≥ 2.43.0. | Japan confirmed eligible; skill installed; proof captured. |
| Dec 10–11 | **Phase 1 — scaffold + first deploy.** Hello-world app via the skill → `amplifygen3 deploy` to preview → production URL live. Prove the whole loop on day 1 (new-tooling risk retired early). | Live preview + production URLs responding. |
| Dec 12–16 | **Phase 2 — data + core.** Postgres schema, seed data (TierLab Fall 2026 notes + AniList API), gap-score computation, ranking list + title detail pages. | Gap list renders from real data, not mocks. |
| Dec 17–22 | **Phase 3 — features + polish.** Auth + watchlist, weekly gap alerts view, trend arrows, UI/UX Pro Max pass, error handling, mobile responsive. | Full user flow works signed-in and signed-out. |
| Dec 23–28 | **Phase 4 — harden + deploy.** Production deploy from GitHub main, liveness + keep-alive plan (weekly ping so the backend never hits the 7-day idle pause), README, repo public. | Production URL stable; README lets a stranger run it. |
| Dec 29–Jan 3 | **Phase 5 — demo video.** <3 min, English narration (Gemini TTS pipeline, proven on FitMirror), shows the gap list answering "what should I watch next". Upload to 「AIでできるラボ」 (Public). | Video URL in hand. |
| Jan 4–8 | **Phase 6 — article.** 500+ words with ALL required sections (overview; problem + why it matters; "aha" moment; tip/community resource; what I learned + would do differently; what it costs to run = $0 on Basic). Proof section included. | Article draft complete. |
| Jan 9–12 | **Phase 7 — buffer + QA.** Full submission dry-run: live URL check, repo check, video check, article check, category tag. Fix anything found. | All 8 requirements green. |
| Jan 13–14 | **Phase 8 — submit.** Builder Center project with category tag `#daily-life-enhancement`, all links attached. | Submission confirmed; screenshot saved. |
| Jan 15 | Deadline day — buffer only. | — |
| Jan 18 week | Gate 1: resume backend + liveness check before AI+human scoring. | App live for judges. |

## 松本's steps (exact list)

1. **Create a builder.aws.com profile** — AWS Builder Center, free, email + display name, ~5 min. No payment. (Needed to enter at all.)
2. **Create an AWS account** (if he doesn't already have one — ask first) — new sign-up flow, email + phone verification (SMS/call, his step). **Payment method: usually NOT required for new customers, but AWS may ask for one as identity verification ($1 hold, 3–5 days, not a charge).** If asked, that is his step and his card; the account then stays on the Amplify Basic plan, which is never billed for Amplify. Set a $0 billing alert at creation.
3. **Nothing else is his** — GitHub repo, skill install, build, deploy, video, article, submission are all my side. (If we later want MAL official API access, a client ID would be an extra optional step — not needed for v1.)
4. **If we win:** prize payout will need tax/bank details (likely a W-8BEN-style form for Japan) — a later step, only if we win. Not a blocker now.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Full terms/exclusion list not yet published; Japan could in theory be excluded | Re-check Rules tab in Phase 0 before serious build days; stop immediately if Japan appears. (All available signals say eligible.) |
| Amplify Gen 3 is 8 days old — thin docs, possible CLI/tooling rough edges | Prove the deploy loop on day 1 (Phase 1 hello-world); keep the stack to Amplify-only (no extra services to debug). |
| Free-tier limits: 5 vCPU-hrs/month incl. builds; backend pauses after 7 days idle, no auto-wake | Batch deploys; weekly keep-alive ping + a resume + liveness check in Gate 1 week (Jan 18). |
| Original-work rule | AniGap is a new, unpublished app. Only methods/patterns (UI system, video pipeline) are reused — no existing published app is submitted or reskinned. |
| Data licensing | AniList public API + his own TierLab notes only. No scraping of MAL/Anime Corner pages. |
| Deadline time-of-day unpublished | Submit by Jan 14 JST; treat Jan 15 as buffer only. |
| Gate 1 is AI + human scoring | Article + video clarity get the same effort as the app (Phases 5–6 are full phases, not afterthoughts). |

## What blocks starting the build

Nothing structural. The only gates are Phase 0 items: (a) 松本's Builder Center profile + AWS account, and (b) the terms re-check confirming Japan is eligible. The build itself can start the moment those two are done (Dec 9 at the earliest). No payment, no purchase, no fee — the whole project runs on the $0 Amplify Basic plan.
