# Proof item 2 — aws-amplify skill capability listing

**Source:** `~/.codex/skills/aws-amplify/SKILL.md` (v3), installed 2026-12-08 from the
official Agent Toolkit service (`https://agent-toolkit.us-east-1.api.aws`,
skill `aws-amplify`, latest version `v3` — see `01-skill-install-transcript.txt`
and `02-skill-install-manual-fetch.log` for how it got here).
**Method:** read the installed SKILL.md in full and listed its capabilities below,
verbatim in substance. This is the "Load the aws-amplify skill. List its capabilities"
step from the proof model in RECON.md.

## What the skill covers

**Gen 3 (default, what AniGap uses):** `amplify.jsonc` + `aws amplifygen3` CLI.
One CLI deploys site + backend. Free on the Basic plan: shareable URLs,
environments, Git / PR / GitHub Actions deploys, rollback, gradual rollouts,
env vars, secrets, logs, domains, firewall, VPC, employee-only environments
(OIDC), integrations. Gen 3 backend: managed Postgres, sign-in (pages, emails,
429s), row level security and 403s, migrations, local stack.

**Gen 2 (not used here):** `amplify/backend.ts`, `npx ampx`, `defineAuth` with
Google sign-in, `define*`, AI Kit, mobile. The skill gives Gen 2 answers only
when a Gen 2 marker is present (`amplify/backend.ts`, `@aws-amplify/backend`,
`amplify_outputs.json`). Gen 1 is explicitly not covered. The two CLIs must
never be mixed.

## Capability areas (by reference file)

| Area | References |
|---|---|
| Setup, CLI, credentials, `create`, adapters | `getting-started.md` |
| Apps, `amplify.jsonc`; routes, SPA; git | `core-app.md`, `core-routes.md`, `core-git.md` |
| Environments, branch tracking, env vars, secrets; URLs, domains | `core-env.md`, `core-var.md`, `domains.md` |
| Deploy; promote, rollback; prebuilt, CI/CD | `deployment-deploy.md`, `deployment-rollback.md`, `deployment-ci-cd.md` |
| Canary / linear rollout | `gradual-deployment.md` |
| ISR cache, tags | `isr-cache.md` |
| Build/runtime errors, limits, pushes/PRs not deploying | `troubleshooting.md` (+ `troubleshooting-*.md`) |
| Integrations (env-var names, `--prefix`) | `integration-overview.md`, `integration-aws.md`, `integration-custom.md` |
| Gating environments: scope, rules, claims | `access-control.md` |
| Firewall (WAF), custom Web ACL, rules | `firewall.md` |
| OIDC, IAM Identity Center, client secret | `identity-provider.md` |
| PR and fork-PR deploys, GitHub Checks | `pull-request-deployments.md` |
| Backend: start, deploy, add, remove, environments, endpoint | `backend-start.md`, `backend-deploy.md`, `backend-add.md`, `backend-remove.md`, `backend-environments.md`, `backend-endpoint.md`, `backend-available.md`, `backend-postgres-best-practices.md`, `backend-page-with-login.md` |
| Backend local: setup, run, dev-server, commands | `backend-local-setup.md`, `backend-local-run.md`, `backend-local-dev-server.md`, `backend-local-commands.md` |
| Backend migrations: create, applied, seed types | `backend-migrations-create.md`, `backend-migrations-applied.md`, `backend-migrations-seed-types.md` |
| Backend auth: grants/RLS, policies, keys, config, sign-in, sign-up email, email templates, Data API, users | `backend-auth-grants-rls.md`, `backend-auth-policies.md`, `backend-auth-keys.md`, `backend-auth-config.md`, `backend-auth-signin.md`, `backend-auth-signup-email.md`, `backend-auth-email-templates.md`, `backend-auth-data-api.md`, `backend-auth-users.md` |
| Backend SDK: client, auth, server, admin | `backend-sdk-client.md`, `backend-sdk-auth.md`, `backend-sdk-server.md`, `backend-sdk-admin.md` |
| Backend database: local, cloud, connect, ORM | `backend-database-local.md`, `backend-database-cloud.md`, `backend-database-connect.md`, `backend-database-orm.md` |
| Backend troubleshooting: stack, commands, data, auth, deployed, deploy failures | `backend-troubleshooting-*.md` |
| Logs, metrics | `logs.md`, `logs-config.md`, `metrics.md`, `debugging*.md` |
| Agent workflows, command output shapes | `agent-workflows.md`, `command-output.md` |

## Guardrails the skill enforces (relevant to AniGap)

- Verify credentials first (`aws amplifygen3 app list`) before cloud work.
- Ask the human before production deploys, production rollback/promotion, deleting an app/environment, disabling access control, or editing production users.
- `local ...` drives the local stack (`local init --type fullstack`); `local run` starts the backend and the dev server it trusts. `create` / `deploy` / `local` / `db` need Docker.
- Schema changes are new files in `migrations/`; never edit an applied migration.
- Tables go in `public`; RLS is on by default; a table's migration also grants it, enables RLS and adds its policies. Never fix access by disabling RLS or `USING (true)` on private data.
- The publishable key is for clients; whatever bypasses RLS stays server-side and is never committed (never in `VITE_*` / `NEXT_PUBLIC_*`, never commit `.secrets/`).
- Recommend `npm run build` locally before deploying; take URLs from CLI output, never from a template.
- Secrets live in Amplify Gen 3 secrets (`var set <NAME> --secret`), never in code.

## How AniGap uses it (Phase 1)

- Scaffold per `getting-started.md` + `core-app.md` (Gen 3, `amplify.jsonc`).
- Backend schema per `backend-migrations-create.md` + `backend-postgres-best-practices.md`
  (tables `titles`, `weekly_scores`, `watchlist`; RLS on, policies in the migration).
- Auth config per `backend-auth-config.md` / `backend-auth-signin.md` (Better Auth sign-in).
- Data API per `backend-auth-data-api.md`; client SDK per `backend-sdk-client.md`.
- Local verification per `backend-local-setup.md` / `backend-local-run.md` (Docker-dependent —
  see the build session log for what the VM could and could not run).
- Deploy (`deployment-deploy.md`) is Phase 1-blocked: no AWS account yet.
