# symbols-page Specification

## Purpose

The symbols page lists crypto symbols and tells users where to report a wrong price.

## Requirements

### Requirement: Wrong price contact line on symbols page
The symbols page SHALL show the line 'Report a wrong price to nate@example.com.' as its last line.

#### Scenario: Symbols page shows the wrong price contact line
- **GIVEN** the user opens the symbols page
- **THEN** the symbols page shows "Report a wrong price to nate@example.com."

#### Scenario: Symbols page places the contact line last
- **GIVEN** the user opens the symbols page
- **THEN** the contact line comes after the symbols list
