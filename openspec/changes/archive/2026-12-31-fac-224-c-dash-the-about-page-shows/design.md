# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/configs-page/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/symbols-page/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/api-version/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@92ff08a (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@92ff08a (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the about page shows the sales phone number Repository: `alternayte/c-dash`. The about page shows a line with the sales phone number, in the form "Sales: <number>". The ticket does not hold the number. Ask me for it. ## Pull request https://github.com/alternayte/c-dash/pull/91 This run chan…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree took "+44 20 7946 0000" as the answer to "What sales phone number should the about page show next to "Sales:"?", because a person gave it in Linear.

## Risks / Trade-offs

- Factoree did not write the spec requirement "Sales phone line on the about page" of alternayte/c-dash, because The requirement "Sales phone line on the about page" has no new scenario. Each added or modified requirement needs one that cites a frozen criterion.
