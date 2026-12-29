# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings/spec.md@0b295a0 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@0b295a0 (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the configs page has a link to the home page In c-dash, the configs page (`pages/configs/index.tsx`) shows a link "Go home" at the end, as the about page does. The link opens `/`. * Do not change a dependency, and do not change another page.

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
