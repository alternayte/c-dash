# settings-tip Specification

## Purpose

Show a tip on the /settings page and return one of the tips from the tip API.

## Requirements

### Requirement: Settings page shows a tip
The /settings page SHALL show one of the tips when the user clicks Show a tip.

#### Scenario: Repeated clicks show a tip without an error
- **GIVEN** the user opens the /settings page
- **WHEN** the user clicks Show a tip 20 times
- **THEN** the page shows the heading "Tip" and no request answers 500 or more
