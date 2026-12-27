# settings Specification

## Purpose

Store the user name and rows per page for the settings page.

## Requirements

### Requirement: Settings API stores names of one or more words
The settings API SHALL store a name of one word or more and answer 200.

#### Scenario: Save a one-word name
- **GIVEN** the current settings name is "Alice Stone"
- **WHEN** a client sends PUT /api/settings with the name "Alice"
- **THEN** the settings API answers 200
- **AND** the response holds the name "Alice"
