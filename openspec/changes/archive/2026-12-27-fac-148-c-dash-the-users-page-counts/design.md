# Design

## Goals / Non-Goals

- Goal: c-dash: the users page counts the shown users In c-dash, the page `/users` says how many users the table shows. * With no filter text, the line says "3 users" when the table holds three users. * With a filter text, the line counts only the users that match the filter. * With one match, the line say…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
- Factoree added the implied criterion "When the filter matches no user, the /users page shows the count "0 users"", because the ticket says "With a filter text, the line counts only the users that match the filter".
