# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@116e5ec (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@116e5ec (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@116e5ec (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@116e5ec (architecture_documentation)
- alternayte/c-dash openspec/specs/symbols-page/spec.md@116e5ec (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@116e5ec (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: an API route returns the version of the app Repository: alternayte/c-dash Add the route `GET /api/version`. It answers 200 with the JSON `{"version":"1.0.0"}`.
- Non-goal: docs/api.md names every API route under pages/api

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree added the implied criterion "`docs/api.md` names every API route under `pages/api`", because the ticket says "`tests/ci/api-docs.test.mjs:10-14`, which the `unit` workflow runs with `node --test tests/ci/*.test.mjs`, lists every `*.ts` under `pages/api` and asserts that `docs/api.md` names…
- Factoree answered "Should the pull request keep the `/api/health` route and document it in `docs/api.md`, or remove `pages/api/health.ts`?" with "Remove `pages/api/health.ts`, because the Work Item asks only for `GET /api/version` and the health route is outside its scope", because The Work Item an…
