# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@504ec79 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@504ec79 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@504ec79 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@504ec79 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@504ec79 (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the symbols page names the contact for a wrong price In c-dash, the symbols page (`pages/symbols/index.tsx`) shows one more line at the end: "Report a wrong price to <email address>." * The ticket does not hold the email address. Ask me for it. * Do not change a dependency, and do not chang…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
- Factoree added the implied criterion "The symbols page shows the report line after the symbols list", because the ticket says "In c-dash, the symbols page (`pages/symbols/index.tsx`) shows one more line at the end: "Report a wrong price to <email address>."".
