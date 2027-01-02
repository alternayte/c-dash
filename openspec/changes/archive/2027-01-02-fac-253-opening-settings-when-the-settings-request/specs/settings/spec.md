## ADDED Requirements

### Requirement: Settings page opens when the settings request fails
The /settings page SHALL show the Settings heading and raise no error when the settings request fails.

#### Scenario: Open the settings page when the settings request fails
- **GIVEN** the settings request answers 500
- **WHEN** the user opens /settings
- **THEN** the page shows the Settings heading
- **AND** the page raises no error
