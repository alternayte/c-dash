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

### Requirement: GraphQL address on the about page
The about page SHALL show the GraphQL HTTP address in one line as 'GraphQL address: <address>'.

#### Scenario: About page shows the GraphQL address
- **GIVEN** NEXT_PUBLIC_ATMOS_GRAPHQL_URL is unset
- **WHEN** the user opens the about page
- **THEN** the page shows "GraphQL address: https://api.atmosbot.com/graphql"

### Requirement: Single source for the about page address
The about page MUST use the GraphQL HTTP address from lib/apollo-client.ts without a second copy of the address.

#### Scenario: About page reuses the Apollo HTTP address
- **GIVEN** lib/apollo-client.ts defines the GraphQL HTTP address
- **WHEN** the user opens the about page
- **THEN** the page contains no literal copy of the address
- **AND** the page shows the address from lib/apollo-client.ts
