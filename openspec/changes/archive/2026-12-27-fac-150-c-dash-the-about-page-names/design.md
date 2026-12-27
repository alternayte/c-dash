# Design

## Context

- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@103867e (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the about page names the GraphQL address In c-dash, the page `/about` says which GraphQL HTTP address the app uses, in one line: "GraphQL address: <address>". * The address is the one that `lib/apollo-client.ts` uses. Do not write the address a second time in the page. * The page changes no…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
- Factoree added the implied criterion "The /about page keeps its privacy line "This app stores no personal data.", its data-source line "The symbols come from the Atmos API.", and its "Show details" toggle", because the ticket says "The page changes nothing else".
- Factoree answered "Where on the about page should the GraphQL address line appear?" with "Place it after the line "The symbols come from the Atmos API." and before the Show details button", because The page already states its data source there, and the Work Item fixes only the line text.
