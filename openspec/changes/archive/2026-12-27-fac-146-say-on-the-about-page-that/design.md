# Design

## Context

- alternayte/c-dash openspec/specs/users-list/spec.md@6f551b1 (architecture_documentation)
- alternayte/c-dash openspec/specs/graphql-endpoint-configuration/spec.md@6f551b1 (architecture_documentation)

## Goals / Non-Goals

- Goal: Say on the about page that the data is sample data The about page says in one line: "The users on the users page are sample data." * The line is under the last line of the page. * A test reads the page source and finds the line.

## Decisions

- Factoree answered "Which existing line is the last line of the about page that the sample data line goes under?" with "Place the sample data paragraph after the "Go home" link, as the last element inside Layout", because The "Go home" link is the last line in pages/about.tsx before the new line, so…
