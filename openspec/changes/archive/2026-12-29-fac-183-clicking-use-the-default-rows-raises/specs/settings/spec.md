## ADDED Requirements

### Requirement: Settings page uses the default rows
The /settings page SHALL set the rows per page field to 10 without an error when the user clicks Use the default rows.

#### Scenario: Use the default rows
- **GIVEN** the user opens the /settings page
- **WHEN** the user clicks the button Use the default rows
- **THEN** the /settings page sets the Rows per page field to 10
- **AND** the page raises no error
- **AND** the Rows per page field is visible
