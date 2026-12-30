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

### Requirement: Users page shows and hides the user CSV
The /users page SHALL show the CSV text on request and hide it again.

#### Scenario: Show as CSV shows the CSV text
- **GIVEN** the /users page shows the button "Show as CSV"
- **WHEN** the user clicks the button "Show as CSV"
- **THEN** the page shows the CSV text in the text box "Users CSV"

#### Scenario: The button says Hide the CSV while CSV shows
- **GIVEN** the /users page shows the button "Show as CSV"
- **WHEN** the user clicks the button "Show as CSV"
- **THEN** the button says "Hide the CSV"

#### Scenario: A click on Hide the CSV hides the CSV text
- **GIVEN** the /users page shows the CSV text and the button "Hide the CSV"
- **WHEN** the user clicks the button "Hide the CSV"
- **THEN** the page shows no text box "Users CSV"

#### Scenario: The button says Show as CSV after hiding
- **GIVEN** the /users page shows the CSV text and the button "Hide the CSV"
- **WHEN** the user clicks the button "Hide the CSV"
- **THEN** the button says "Show as CSV"

### Requirement: Users page names the access team
The /users page SHALL show the line "Ask The platform team for access." under the user count.

#### Scenario: The page names the platform team
- **GIVEN** the /users page loads the sample users
- **THEN** the page shows "Ask The platform team for access." after the user count

#### Scenario: The access line sits below the count
- **GIVEN** the /users page loads the sample users
- **THEN** the access line appears below the count of users

### Requirement: Users page shows the sort instruction
The /users page SHALL show the line "Use Sort by name to order the list." above the list of users.

#### Scenario: The users page shows the sort instruction
- **GIVEN** the /users page loads the sample users
- **THEN** the /users page shows "Use Sort by name to order the list."

#### Scenario: The sort instruction sits above the user list
- **GIVEN** the /users page loads the sample users
- **THEN** the sort instruction appears above the list of users

### Requirement: Users page handles a failed source request
The /users page SHALL stay usable and show the heading "Users List" when the source request fails with a network error.

#### Scenario: A network failure on the source request raises no error
- **GIVEN** the /users page is open
- **WHEN** each request to /api/import fails with a network error
- **AND** the user clicks the button "Show the source of the list"
- **THEN** the page raises no uncaught error, no request answers 500 or more, and "Users List" shows
