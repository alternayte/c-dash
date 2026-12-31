## ADDED Requirements

### Requirement: Settings page shows the next backup
The /settings page SHALL show the next backup day when the user clicks Show the next backup.

#### Scenario: Show the next backup
- **GIVEN** the user opens the /settings page
- **WHEN** the user clicks Show the next backup
- **THEN** the page shows the next backup day
- **AND** the page does not show "Not known"
