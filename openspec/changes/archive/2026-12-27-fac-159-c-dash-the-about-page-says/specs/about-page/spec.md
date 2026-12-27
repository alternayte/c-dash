## ADDED Requirements

### Requirement: Privacy lines on the about page
The about page SHALL show 'This app stores no personal data.' and the line 'This app sets no cookies.' below it.

#### Scenario: About page shows the personal data line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "This app stores no personal data."

#### Scenario: Cookies line below the personal data line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "This app sets no cookies." below "This app stores no personal data."
