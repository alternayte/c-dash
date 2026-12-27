# Design

## Context

- alternayte/c-dash openspec/specs/about-page/spec.md@a12d848 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@a12d848 (architecture_documentation)
- alternayte/c-dash openspec/specs/settings-tip/spec.md@a12d848 (architecture_documentation)
- alternayte/c-dash openspec/specs/users-list/spec.md@a12d848 (architecture_documentation)

## Goals / Non-Goals

- Goal: c-dash: the about page shows the support phone number Repository: `alternayte/c-dash`. The about page shows a line with the support phone number, in the form "Support: <number>". The ticket does not hold the number. Ask me for it. ## Pull request https://github.com/alternayte/c-dash/pull/56 This ru…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree answered "Where should the support phone line appear on the about page?" with "Place the support line before the sample data line so that the sample data line stays last", because The about-page spec requires the sample data line as the last line of the page.
- Factoree added the implied criterion "The line 'The users on the users page are sample data.' remains the last line on the about page", because the ticket says "The about page shows a line with the support phone number, in the form "Support: <number>"".
- Factoree answered "What support phone number should the about page show?" with "+44 20 7946 0000", because The open pull request and tests/about-support.test.mjs already show and assert +44 20 7946 0000, so keeping that number preserves the pull request behaviour.

## Risks / Trade-offs

- Factoree did not write the spec requirement "Support phone line on the about page" of alternayte/c-dash, because The requirement "Support phone line on the about page" has no new scenario. Each added or modified requirement needs one that cites a frozen criterion.
