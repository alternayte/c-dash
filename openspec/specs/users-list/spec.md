# users-list Specification

## Purpose

Show the users table on the /users page and report how many users it shows.

## Requirements

### Requirement: Users page counts the shown users
The /users page SHALL show the count of users that the table currently shows.

#### Scenario: The users page shows the total user count
- **GIVEN** the filter text is empty and the table shows four users
- **THEN** the /users page shows the text "4 users"

#### Scenario: A filter counts only matching users
- **GIVEN** the filter text is "a" and three users match
- **THEN** the /users page shows the text "3 users"

#### Scenario: One matching user uses the singular count
- **GIVEN** the filter text is "car" and one user matches
- **THEN** the /users page shows the text "1 user"

#### Scenario: No matching user shows a zero count
- **GIVEN** the filter text is "zzz" and no user matches
- **THEN** the /users page shows the text "0 users"
