# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/configs-page/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/symbols-page/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/api-version/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@9703847 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@9703847 (architecture_documentation)

## Goals / Non-Goals

- Goal: The next-backup API answers 500 Fix this defect in the repository `alternayte/c-dash`. **Verdict:** Real defect. It failed the same way in 3 of 3 new sandboxes, and the refuter could not disprove it from the code. **Expected:** GET /api/backup answers 200. **Actual:** GET /api/backup answered 500. …

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree added the implied criterion "The backup handler picks an index inside its days array", because the ticket says "DAYS has only two entries, so the index is 2 or 3 half the time and place is undefined".
- Factoree added the implied criterion "Clicking Show the next backup on the /settings page shows the next backup day", because the ticket says "On the Settings page, clicking Show the next backup only shows Not known".
- Factoree added the implied criterion "The backup handler picks a day from its Monday and Thursday list with an index inside that list", because the ticket says "The backup day is picked as DAYS[Math.floor(Math.random() * 4)], but DAYS has only two entries, so the index is 2 or 3 half the time and p…
- Factoree added the implied criterion "The /settings page shows the next backup day and not 'Not known' after the user clicks Show the next backup", because the ticket says "On the Settings page, clicking Show the next backup only shows Not known".

## Risks / Trade-offs

- Factoree did not write the spec requirement "Backup route answers with a backup day" of alternayte/c-dash, because The requirement "Backup route answers with a backup day" has no new scenario. Each added or modified requirement needs one that cites a frozen criterion.
- Factoree did not write the spec requirement "Settings page shows the next backup" of alternayte/c-dash, because The requirement "Settings page shows the next backup" has no new scenario. Each added or modified requirement needs one that cites a frozen criterion.
