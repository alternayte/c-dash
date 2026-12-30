## ADDED Requirements

### Requirement: Users page handles a failed source request
The /users page SHALL stay usable and show the heading "Users List" when the source request fails with a network error.

#### Scenario: A network failure on the source request raises no error
- **GIVEN** the /users page is open
- **WHEN** each request to /api/import fails with a network error
- **AND** the user clicks the button "Show the source of the list"
- **THEN** the page raises no uncaught error, no request answers 500 or more, and "Users List" shows
