# graphql-endpoint-configuration Specification

## Purpose

The dashboard connects to the Atmos GraphQL API through configurable URLs. An operator can point the HTTP and WebSocket clients at another server.

## Requirements

### Requirement: Configured Atmos GraphQL endpoints
The app SHALL read the GraphQL HTTP URL from NEXT_PUBLIC_ATMOS_GRAPHQL_URL and the WebSocket URL from NEXT_PUBLIC_ATMOS_GRAPHQL_WS_URL.

#### Scenario: HTTP link uses the configured URL
- **GIVEN** NEXT_PUBLIC_ATMOS_GRAPHQL_URL is set to a fake server URL
- **WHEN** the app creates the GraphQL HTTP link
- **THEN** the HTTP link sends requests to that URL

#### Scenario: WebSocket link uses the configured URL
- **GIVEN** NEXT_PUBLIC_ATMOS_GRAPHQL_WS_URL is set to a fake server URL
- **WHEN** the app creates the GraphQL WebSocket link
- **THEN** the WebSocket link connects to that URL
