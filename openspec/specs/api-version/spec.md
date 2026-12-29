# api-version Specification

## Purpose

The app reports its version to callers through an API route.

## Requirements

### Requirement: Version API route
The app SHALL answer GET /api/version with status 200 and the JSON body {"version":"1.0.0"}.

#### Scenario: GET /api/version returns the version
- **GIVEN** the app runs
- **WHEN** a caller sends GET /api/version
- **THEN** the response has status 200
- **AND** the response body holds "version":"1.0.0"
