## ADDED Requirements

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
