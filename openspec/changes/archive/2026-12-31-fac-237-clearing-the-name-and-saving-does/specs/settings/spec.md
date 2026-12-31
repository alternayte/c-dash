## ADDED Requirements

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
