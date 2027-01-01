# health Specification

## Purpose

Report the health of the app through an API route.

## Requirements

### Requirement: Health route reports ok
The /api/health route SHALL answer 200 with the JSON key ok set to true.

#### Scenario: Health route answers 200 with ok true
- **GIVEN** the app is running
- **WHEN** a client sends GET /api/health
- **THEN** the route answers 200 with the JSON key ok set to true
