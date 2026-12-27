# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@0f47d4b (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@0f47d4b (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@0f47d4b (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@0f47d4b (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the about page shows the support phone number Repository: `alternayte/c-dash`. The about page shows a line with the support phone number, in the form "Support: <number>". The ticket does not hold the number. Ask me for it.

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree answered "Where should the support phone line appear on the about page?" with "Place the support line before the sample data line so that the sample data line stays last", because The about-page spec requires the sample data line as the last line of the page.
