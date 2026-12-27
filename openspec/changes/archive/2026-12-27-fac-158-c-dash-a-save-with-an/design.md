# Design

## Context

- alternayte/c-dash openspec/specs/settings-tip/spec.md@4628984 (architecture_documentation)
- alternayte/c-dash openspec/specs/about-page/spec.md@4628984 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@4628984 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@4628984 (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: a save with an empty name value answers 500 Repository: `alternayte/c-dash`. `PUT /api/settings` with the JSON body `{"name": null, "rows": 20}` answers 500. It must answer 200, keep the stored name and store the rows. The answer holds `"rows":20`. Do not change how a name of one word behav…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree added the implied criterion "PUT /api/settings with a one-word name answers 500 as it does on the base commit", because the ticket says "Do not change how a name of one word behaves".
