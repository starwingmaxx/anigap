# RECON — AWS Amplify Your Ideas Hackathon

**Verified:** 2026-12-08 (official hackathon page, AWS Amplify docs, AWS sign-up FAQ, Agent Toolkit sources).
**Hackathon page:** https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas
**Prize pool:** $100,000 cash + $50,000 AWS Promotional Credits (5 champions $15,000 + $5,000 credits; 5 runners-up $5,000 + $5,000 credits). Winners also get a showcase slot, a feature in a demo video at re:Invent 2027, a swag bundle, and a winner's certificate.
**Deadline:** projects due **2027-01-15** (no time-of-day published on the page — plan to submit by Jan 14 JST).

## 1. Eligibility

- **Age:** 18 or older. 松本 is 22 — OK.
- **Profile:** a builder.aws.com (AWS Builder Center) profile is required. Profile creation is a 松本 step (AWS Builder ID, free, email + name, ~5 min, no payment).
- **Japan eligibility:** ⚠️ **NOT finally verifiable from the official page as of 2026-12-08.** The page says "Some countries … can't enter. See Rules for the full list" — but the Rules tab as crawled contains only the summary; the full exclusion list is not exposed (an older crawl said "coming soon" / "coming Dec 7 at official launch"). Two strong signals that Japan IS eligible:
  - The closely related AWS Builder Center challenge (Builder Showcase Challenge, Aug 2026) lists exclusions: Argentina, Australia, Brazil, Hong Kong, Indonesia, Italy, Malaysia, Philippines, Poland, Russia, Singapore, Spain, Thailand, Vietnam, Cuba, Iran, Syria, North Korea, UAE, Belarus, DNR, LNR, Crimea. **Japan is not on it.**
  - The standard AWS/Devpost exclusion set (Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, OFAC-sanctioned) also does not include Japan.
  - Third-party coverage describes this hackathon as "global" / "from anywhere in the world".
- **Action:** re-check the Rules tab for the full terms before the build invests serious days (Phase 0, Dec 8–9). If Japan appears on the final list, stop immediately. **Verdict: GO, with this one re-check.**

## 2. AWS Agent Toolkit + Amplify skill

- **What it is:** the Agent Toolkit for AWS (official repo: https://github.com/aws/agent-toolkit-for-aws) is AWS's agent-skill distribution for coding agents (Codex, Claude Code, Cursor, Kiro). Skills are task-specific instruction packs the agent loads when a request matches.
- **Install:** `aws agent-toolkit add-skill --skill-name aws-amplify` (then restart the coding agent). The skill lands in the agent's local skill configuration; no AWS resources are created by the install itself.
- **What the skill does:** teaches the agent the Amplify Gen 3 commands (`aws amplifygen3 local init`, `aws amplifygen3 deploy`, Git-connected production deploy, logs, rollback). Built-in guardrails: the agent must ask the human before production deploys, deleting an app/backend, disabling access control, or editing production users.
- **"Proof that the Amplify skill was installed and used":** the page does NOT define the exact artifact. The defensible proof package (modelled on the official nextwork.ai Amplify tutorial, which requires "a repeatable deployment trail with agent logs plus two entries in the Amplify deployment history"):
  1. Terminal transcript + screenshot of `aws agent-toolkit add-skill --skill-name aws-amplify` and its confirmation.
  2. The skill's capability listing from the agent (prompt: "Load the aws-amplify skill. List its capabilities…").
  3. Agent session logs showing the skill being invoked for the build/deploy.
  4. Amplify deployment history entries (preview + production) in the console.
  5. A `docs/proof/` folder in the repo + a proof section in the article.
  Keep all five; if the judges want one specific form, one of them will match.

## 3. AWS account + Amplify free tier

- **Is an AWS account required?** Yes — Amplify deploys into 松本's own AWS account.
- **New Amplify (Gen 3, launched 2026-11-30):** one service = hosting + managed PostgreSQL 17 + sign-in (Better Auth) + auto-generated PostgREST Data API. CLI is `aws amplifygen3` (part of AWS CLI v2, needs ≥ 2.43.0). Deploy via `aws amplifygen3 deploy` or Git push; preview + production environments; one-step rollback. Live in 9 regions **including Asia Pacific (Tokyo)**.
- **Basic plan (the "free tier" the hackathon requires): $0, no time limit.**
  - 25 apps, 2 environments/app, 2 backends; 5 vCPU-hours + 400 GB-hours memory/month (builds count against this); 1 GB database storage per backend; 100 BCU-hours per backend; 100 GB data transfer; 1M CDN requests.
  - **On Basic, nothing is ever billed for Amplify.** When an allowance runs out, that resource pauses until next month. Overages are off by default and cannot be turned on for Basic.
  - ⚠️ **Backend idle 7 days → paused, and a request does NOT wake it** (resume with `aws amplifygen3 backend resume`). Judging starts the week of Jan 18 — schedule a resume + liveness check in that week.
  - ⚠️ Builds consume the 5 vCPU-hours. Keep deploy count low (batch changes; use preview sparingly).
- **Payment method to create an AWS account:** under the **new sign-up flow (from 2026-09-16)**, "for most new customers, no credit card is required" — sign-up with Google/GitHub/Apple/Amazon login is possible. AWS **may still ask for a payment method** as an identity-verification step ($1 hold for 3–5 days, not a charge). New accounts also get $100 in AWS credits at sign-up (+ up to $100 more for exploration activities); the Free plan account closes after 6 months or when credits run out.
  - ⚠️ **If 松本 already has an AWS account** (none is on record in our memory), a second account may be ineligible for the Free plan / credits, and payment info would then be required. **Ask him at registration time; if he has one, use that existing account.**
  - This is the one step with a possible payment touch. It is 松本's step (identity + phone verification via SMS/call are his), and it is also the project's only real cost risk — mitigated by staying on Basic (never billed for Amplify) + a $0 budget alert set at account creation.

## 4. Submission requirements (verbatim from the official page)

Every submission must include:

1. **Agent Toolkit:** Proof that the Amplify skill was installed in the AWS Agent Toolkit, and used to build your app.
2. **Amplify deployment:** A web app deployed on AWS Amplify, built on the Amplify free tier.
3. **Live app:** A working app anyone can reach at a public URL during judging. Apps that are not live do not move on to judging.
4. **GitHub repo:** A link to your repo with your app code and a README.
5. **Demo video:** Under 3 minutes, showing your app in action. (See Rules for full details.)
6. **Article:** 500+ words covering an overview of your build, why it matters and the problem it solves, an "aha" moment during your build, a tip or community resource that helped you, what you learned and would do differently, and what your app costs to run.
7. **Category tag:** One category tag on your project in Builder Center: `#workplace-efficiency`, `#daily-life-enhancement`, `#commercial-potential`, `#social-good`, or `#personal-expression`.
8. **Original work:** An app that has not been published before.

## 5. Judging

- **Gate 1 (week of Jan 18):** AI + human scoring → top 100 semi-finalists.
- **Gate 2 (week of Jan 25):** AWS experts pick 50 finalists.
- **Finalist revisions (week of Feb 1):** finalists get judge feedback and one week to refine.
- **Gate 3 (week of Feb 8):** judges pick 10 winners, 2 per category.
- **Winners announced:** week of Feb 22.
- **Scoring (25% each):**
  - Technical innovation and originality — freshness + creative use of Amplify/other AWS services.
  - Craft and execution — clean responsive UI, error handling, organised repo, README that lets someone else run the code; reliably live at the public URL.
  - Usefulness and impact — solves a real problem for a named user; proves it makes their day faster/easier/better.
  - Creativity and storytelling — article + demo video explain the idea, build, and learning; opens with the problem; honest "aha" moment.

## 6. Risks (for PLAN.md)

- Full terms/exclusion list not yet published on the page — re-check in Phase 0.
- Amplify Gen 3 is 8 days old (launched Nov 30, 2026): new-tooling learning curve, thin docs, possible rough edges. Mitigation: prove the deploy on day 1 with a hello-world.
- Free-tier traps: 5 vCPU-hrs incl. builds; 7-day idle backend pause (no auto-wake) — both scheduled around.
- Original-work rule: the app must be new and unpublished. Methods/patterns (UI system, video pipeline) may be reused; no existing published app (FitMirror, AgentDesk, etc.) may be submitted or reskinned.
- Data licensing: use only the public AniList GraphQL API + 松本's own TierLab research notes for seed data. No scraping of MAL/Anime Corner pages; MAL official API only if a client ID is obtained (optional, his step).

## Sources (checked 2026-12-08)

- Hackathon page (builder.aws.com) — requirements, categories, judging, prizes, timeline.
- AWS Amplify docs (docs.aws.amazon.com/amplify) — agent deploy guide, `aws agent-toolkit add-skill --skill-name aws-amplify`.
- AWS Amplify pricing page via 9to5amazon / benhalpern / wring.co / logeshwaran.org (checked Dec 1, 2026) — Basic $0 allowances, pause-not-bill behaviour, 7-day idle pause.
- AWS Free Tier / sign-up FAQ (aws.amazon.com/start-here) + fastero.com (checked Dec 3, 2026) — new sign-up, no card for most new customers, $1 verification hold, $100 credits.
- nextwork.ai "Deploy a Web App with AWS Amplify" — skill install prompts + deployment-trail proof model.
- Builder Showcase Challenge terms (builder.aws.com) — the closest published AWS Builder Center exclusion list (no Japan).
- Amplify launch coverage (neoteo, infoq, unite.ai, etc.) — 9 launch regions incl. Tokyo; `amplifygen3` in AWS CLI ≥ 2.43.0.
