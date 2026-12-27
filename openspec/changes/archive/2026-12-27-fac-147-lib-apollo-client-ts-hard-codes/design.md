# Design

## Goals / Non-Goals

- Goal: lib/apollo-client.ts hard-codes https://api.atmosbot.com/graphql and wss://api.atmosbot.com/graphql. Read the GraphQL H… Repository: alternayte/c-dash The Factoree setup of this repository needs this app change: * lib/apollo-client.ts hard-codes [https://api.atmosbot.com/graphql](<https://api.atmos…

## Decisions

- Factoree chose alternayte/c-dash, because the issue names alternayte/c-dash.
- Factoree answered "When NEXT_PUBLIC_ATMOS_GRAPHQL_URL or NEXT_PUBLIC_ATMOS_GRAPHQL_WS_URL is unset, should the client keep its current default endpoint?" with "Keep the current development and production defaults when the variable is unset", because Deployments and local runs that do not set the ne…
- Factoree answered "When NODE_ENV is development and an environment variable is set, which URL should win?" with "The environment variable wins over the development localhost default", because The Work Item says the app reads the URL from the environment so the setup can point it at a fake.
