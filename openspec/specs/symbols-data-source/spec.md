# symbols-data-source Specification

## Purpose

The symbols page states where its data comes from.

## Requirements

### Requirement: Symbols page names the Atmos API as data source
The /symbols page SHALL show the line "The symbols come from the Atmos API." under its heading.

#### Scenario: Source file shows the data source line
- **GIVEN** the symbols page source file
- **WHEN** a test reads the source file
- **THEN** the source holds the Atmos API line after the Symbols heading

#### Scenario: Symbols page renders the data source line
- **GIVEN** the user opens the /symbols page
- **WHEN** the page renders
- **THEN** the page shows "The symbols come from the Atmos API." after the Symbols heading

#### Scenario: Browser sees the line after the heading
- **GIVEN** the /symbols route loads in the browser
- **WHEN** the page finishes rendering
- **THEN** the text "The symbols come from the Atmos API." appears after "Symbols"
