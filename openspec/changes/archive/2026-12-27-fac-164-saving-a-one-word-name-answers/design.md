# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@1d7abc4 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@1d7abc4 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@1d7abc4 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@1d7abc4 (architecture_documentation)

## Goals / Non-Goals

- Goal: Saving a one-word name answers 500 Fix this defect in the repository `alternayte/c-dash`. **Verdict:** Real defect. It failed the same way in 3 of 3 new sandboxes, and the refuter could not disprove it from the code. **Expected:** PUT /api/settings answers 200 and holds "Alice". **Actual:** PUT /ap…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree answered "What initials should a one-word name such as Alice produce?" with "Return the first letter of the only word, uppercased, so Alice gives A", because The initials helper splits the name into words and takes the first letter of each word. A one-word name has one word, so it has one …
