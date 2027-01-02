# settings Specification

## Purpose

Store the user name and rows per page for the settings page.

## Requirements

### Requirement: Settings API stores names of one or more words
The settings API SHALL store a name of one word or more and answer 200.

#### Scenario: Save a one-word name
- **GIVEN** the current settings name is "Alice Stone"
- **WHEN** a client sends PUT /api/settings with the name "Alice"
- **THEN** the settings API answers 200
- **AND** the response holds the name "Alice"

### Requirement: Settings API stores rows per page from 1 to 100
The settings API SHALL store any whole number of rows per page from 1 to 100 and answer 200.

#### Scenario: Save 100 rows per page
- **GIVEN** the current settings rows are 10
- **WHEN** a client sends PUT /api/settings with 100 rows
- **THEN** the settings API answers 200
- **AND** the response holds 100 rows

#### Scenario: Read back 100 rows per page
- **GIVEN** the client saved 100 rows per page
- **WHEN** a client sends GET /api/settings
- **THEN** the response answers 200
- **AND** the response holds 100 rows

### Requirement: Settings page shows the session note
The /settings page SHALL show the line 'The values go back to the defaults when the server restarts.' under the Settings heading.

#### Scenario: Settings page shows the session note
- **GIVEN** the user opens the /settings page
- **THEN** the page shows "The values go back to the defaults when the server restarts." below the "Settings" heading

### Requirement: Settings page uses the default rows
The /settings page SHALL set the rows per page field to 10 without an error when the user clicks Use the default rows.

#### Scenario: Use the default rows
- **GIVEN** the user opens the /settings page
- **WHEN** the user clicks the button Use the default rows
- **THEN** the /settings page sets the Rows per page field to 10
- **AND** the page raises no error
- **AND** the Rows per page field is visible

### Requirement: Settings page needs a name
The /settings page SHALL keep the old name and show "A name is needed" when a person saves an empty name.

#### Scenario: Show the message for an empty name
- **GIVEN** the user opens the /settings page
- **WHEN** the user clears the Name field and clicks Save settings
- **THEN** the page shows "A name is needed" above the form

#### Scenario: Keep the old name for an empty name
- **GIVEN** the user opens the /settings page
- **WHEN** the user clears the Name field and clicks Save settings
- **THEN** the Name field keeps the old name

### Requirement: Settings page shows the next backup
The /settings page SHALL show the next backup day when the user clicks Show the next backup.

#### Scenario: Show the next backup
- **GIVEN** the user opens the /settings page
- **WHEN** the user clicks Show the next backup
- **THEN** the page shows the next backup day
- **AND** the page does not show "Not known"

### Requirement: Settings page opens when the settings request fails
The /settings page SHALL show the Settings heading and raise no error when the settings request fails.

#### Scenario: Open the settings page when the settings request fails
- **GIVEN** the settings request answers 500
- **WHEN** the user opens /settings
- **THEN** the page shows the Settings heading
- **AND** the page raises no error
