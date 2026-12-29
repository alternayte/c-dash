# configs-page Specification

## Purpose

Show the configs page and its link to the home page.

## Requirements

### Requirement: Configs page shows a Go home link
The configs page SHALL show a link 'Go home' at the end that opens '/'.

#### Scenario: Configs page shows the Go home link
- **GIVEN** the user opens the configs page
- **THEN** the configs page shows the link "Go home" at the end

#### Scenario: Go home link opens the home page
- **GIVEN** the user opens the configs page
- **WHEN** the user clicks the link "Go home"
- **THEN** the app shows the home page at "/"
