# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@0b295a0 (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the settings page says that the values are for this session In c-dash, the settings page (`pages/settings.tsx`) shows one more line under the heading "Settings": "The values go back to the defaults when the server restarts." * Do not change a dependency, and do not change another page.

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
- Factoree added the implied criterion "The Settings page keeps the Name and Rows per page inputs and the Show a tip button", because the ticket says "In c-dash, the settings page (`pages/settings.tsx`) shows one more line under the heading "Settings": "The values go back to the defaults when the ser…
