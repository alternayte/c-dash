# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/configs-page/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/symbols-page/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/api-version/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@edfbe79 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@edfbe79 (architecture_documentation)

## Goals / Non-Goals

- Goal: The next-backup API answers 500 Fix this defect in the repository `alternayte/c-dash`. **Verdict:** Real defect. It failed the same way in 3 of 3 new sandboxes, and the refuter could not disprove it from the code. **Expected:** GET /api/backup answers 200. **Actual:** GET /api/backup answered 500. …

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree added the implied criterion "The backup handler picks an index inside its days array", because the ticket says "DAYS has only two entries, so the index is 2 or 3 half the time and place is undefined".
- Factoree added the implied criterion "Clicking Show the next backup on the /settings page shows the next backup day", because the ticket says "On the Settings page, clicking Show the next backup only shows Not known".
