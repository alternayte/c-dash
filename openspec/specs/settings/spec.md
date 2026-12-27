# settings Specification

## Purpose

Keep the stored name and store the rows per page through the settings API.

## Requirements

### Requirement: Settings save keeps the stored name
The settings API SHALL keep the stored name and store the rows when a save has a null name.

#### Scenario: A null name save answers 200 with rows 20
- **GIVEN** the settings API holds a stored name
- **WHEN** the client saves the name null and rows 20
- **THEN** the response answers 200
- **AND** the response holds "rows": 20

#### Scenario: A null name save keeps the stored name
- **GIVEN** the settings API holds the name "Alice Stone"
- **WHEN** the client saves the name null and rows 20
- **THEN** GET /api/settings shows the name "Alice Stone" and rows 20

### Requirement: One-word name save keeps its response
The settings API SHALL keep the current behaviour for a save with a one-word name.

#### Scenario: A one-word name save answers 500
- **GIVEN** the settings API is running
- **WHEN** the client saves the name "Alice" and rows 20
- **THEN** the response answers 500
