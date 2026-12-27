# Design

## Goals / Non-Goals

- Goal: c-dash: the users page counts the shown users In c-dash, the page `/users` says how many users the table shows. * With no filter text, the line says "3 users" when the table holds three users. * With a filter text, the line counts only the users that match the filter. * With one match, the line say…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names c-dash.
- Factoree added the implied criterion "When the filter matches no user, the /users page shows the count "0 users"", because the ticket says "With a filter text, the line counts only the users that match the filter".
- Factoree added the implied criterion "With filter text "zzz" that matches no user, the /users page shows the text "0 of 4 users"", because the ticket says "Choose what the line says when no user matches".
- Factoree answered "What should the /users count line say when a filter text matches no user?" with "It shows "0 of 4 users", with 0 shown and 4 total for the sample users", because The decision requires filter text to show the shown count and the total count as "3 of 4 users", so zero matches follo…
