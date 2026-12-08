# AniGap

AniGap is a weekly anime gap radar for the **#daily-life-enhancement** category. It compares two overseas fan charts so you can see where they agree, explore their biggest splits, and save titles to a browser watchlist.

## Fall 2026 snapshot

| Source | Voting window | Published |
| --- | --- | --- |
| [Anime Corner Week 9](https://animecorner.me/fall-2026-anime-rankings-week-9/) | Nov 27–Dec 4, 2026 | Dec 4, 2026 |
| [Anime Trending Week 8](https://www.facebook.com/Anitrendz/posts/pfbid02aPr1xUEo4o6v155bGUF53ovcSu2EP8z5S2cgN1dWhgCkFiWA5wkFCpHw5h9HePhul) | Nov 22–29, 2026 | Nov 29, 2026 |

The TierLab research snapshot was collected on Dec 5, 2026. Anime Trending is one chart week older, so timing can explain some differences. The seed combines Anime Corner’s top 20 and Anime Trending’s top 10, with cross-source exceptions from the notes. The browser uses the public AniList GraphQL API for optional metadata and covers. Rankings, title details, methodology, and the watchlist work from bundled data.

## Gap score

```text
gap = abs(rankAC - rankAT)
gapScore = min(100, round(gap / 18 * 100))
```

18 is the largest observed divergence in this seed. Rayearth was #24 on Anime Corner and #6 on Anime Trending, giving it 100.

When a rank is missing, use the seed window edge plus one for scoring. That means 21 for Anime Corner and 11 for Anime Trending. The app labels those source ranks **Outside top 20** or **Outside top 10**. The direction favours the lower numerical rank used by the formula, with gaps of two places or fewer marked **Aligned**. Directions based on a proxy can differ from the actual chart order. The default sort uses descending gap score and then ascending best known rank.

## Run locally

```sh
cd app
npm install
npm run dev
npm run build
npm test
```

Use Node.js 24. See the [app README](app/README.md) for preview and optional AniList enrichment commands.

## Amplify Gen 3 deployment

The planned Amplify Basic cost is **$0** within the plan allowances. [AWS Amplify pricing](https://aws.amazon.com/amplify/pricing/)

The root `amplify.jsonc` defines the Vite build and enables the managed Postgres backend with Better Auth email/password sign-in. The migration defines `titles`, `weekly_scores`, and the owner-scoped `watchlist`. Amplify generates the Data API from the schema and its access policies.

For a later deployment with an authorized AWS identity and the Amplify Basic plan:

1. From the repository root, check the target region and credentials with `aws amplifygen3 app list --region ap-northeast-1`. Check whether `anigap` already exists in that account with `aws amplifygen3 app get --app anigap --region ap-northeast-1`.
2. Validate the local backend with `aws amplifygen3 local run` using Docker or Finch. Check the migration and exercise the Data API with anonymous and distinct authenticated users.
3. Deploy a preview with `aws amplifygen3 deploy --region ap-northeast-1`. Verify the CLI-provided URL, migration, sign-in and Data API policies before requesting production approval.
4. After approval, run `aws amplifygen3 deploy -e production --region ap-northeast-1` and check the production URL.

Phase 1 stores the watchlist in localStorage. Connecting the browser to Amplify sign-in and syncing the watchlist are deployment-phase work. The database starts with an empty schema, and the Phase 1 frontend reads its bundled snapshot.

## Phase 2

Add a Japanese domestic ranking through manual data entry and define a separate Japan-vs-world comparison. Phase 1 measures cross-source divergence between overseas charts.
