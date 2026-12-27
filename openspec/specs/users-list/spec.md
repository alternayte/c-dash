# users-list Specification

## Purpose

Show the users table on the /users page and report how many users it shows.

## Requirements

### Requirement: Users page counts the shown users
The /users page SHALL show the count of shown users and, with filter text, the total user count.

#### Scenario: The users page shows the total user count
- **GIVEN** the filter text is empty and the table shows four users
- **THEN** the /users page shows the text "4 users"

#### Scenario: A filter shows matching and total users
- **GIVEN** the filter text is "a" and three of the four users match
- **THEN** the /users page shows the text "3 of 4 users"

#### Scenario: One matching user shows one of the total
- **GIVEN** the filter text is "car" and one of four users matches
- **THEN** the /users page shows the text "1 of 4 users"

#### Scenario: No matching user shows zero of the total
- **GIVEN** the filter text is "zzz" and no user matches
- **THEN** the /users page shows the text "0 of 4 users"
