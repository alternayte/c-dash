# backup Specification

## Purpose

Return the next backup day for the operators of the app.

## Requirements

### Requirement: Backup route answers with a backup day
The /api/backup route SHALL answer 200 with the next backup day.

#### Scenario: Backup route answers 200
- **GIVEN** the app is running
- **WHEN** a client sends GET /api/backup
- **THEN** the route answers 200

#### Scenario: Backup route picks a listed backup day
- **GIVEN** the app is running
- **WHEN** a client sends GET /api/backup
- **THEN** the response text names Monday or Thursday
