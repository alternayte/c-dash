## ADDED Requirements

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
