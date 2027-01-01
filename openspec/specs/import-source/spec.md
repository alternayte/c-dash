# import-source Specification

## Purpose

Report the source of the user list through an API route.

## Requirements

### Requirement: Import route answers with the user source
The /api/import route SHALL answer 200 with the key text naming the user list source.

#### Scenario: Import route answers 200
- **GIVEN** the app is running
- **WHEN** a client sends GET /api/import
- **THEN** the route answers 200

#### Scenario: Import route names a listed user source
- **GIVEN** the app is running
- **WHEN** a client sends GET /api/import
- **THEN** the JSON answer holds text that is "The users come from: csv file." or "The users come from: directory."
