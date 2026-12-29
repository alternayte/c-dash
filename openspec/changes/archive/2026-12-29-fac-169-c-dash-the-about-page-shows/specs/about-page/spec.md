## ADDED Requirements

### Requirement: Office opening hours line on the about page
The about page SHALL show the line 'The office is open from 09:00 to 17:00.' as its last line.

#### Scenario: About page shows the opening hours line last
- **GIVEN** the user opens the about page
- **THEN** the last line of the page shows "The office is open from 09:00 to 17:00."

### Requirement: Sample data line before the opening hours line
The about page SHALL show the sample data line before the opening hours line.

#### Scenario: About page shows sample data before opening hours
- **GIVEN** the user opens the about page
- **THEN** the page shows "The users on the users page are sample data."
- **AND** the page shows "The office is open from 09:00 to 17:00." after it

## REMOVED Requirements

### Requirement: Sample data line on the about page
**Reason**: The office opening hours line becomes the last line of the about page.
**Migration**: The requirement 'Sample data line before the opening hours line' covers the sample data line.
