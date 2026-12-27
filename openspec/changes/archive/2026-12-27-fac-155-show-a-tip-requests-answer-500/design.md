# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@4b81b6b (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@4b81b6b (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@4b81b6b (architecture_documentation)

## Goals / Non-Goals

- Goal: Show a tip requests answer 500 intermittently Fix this defect in the repository `alternayte/c-dash`. **Verdict:** Real defect. It failed the same way in 3 of 3 new sandboxes, and the refuter could not disprove it from the code. **Expected:** The page raises no error and no request answers 500 or mo…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree added the implied criterion "On /settings, clicking the "Show a tip" button repeatedly always shows one of the tips and never shows "No tip"", because the ticket says "Clicking Show a tip repeatedly on the Settings page sometimes sends GET /api/tip and receives a 500 Internal Server Error,…
