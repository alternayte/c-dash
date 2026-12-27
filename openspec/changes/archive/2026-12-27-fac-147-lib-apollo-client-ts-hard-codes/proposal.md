# FAC-147 lib/apollo-client.ts hard-codes https://api.atmosbot.com/graphql and wss://api.atmosbot.com/graphql. Read the GraphQL H…

Work item: https://linear.app/factoree-test/issue/FAC-147/libapollo-clientts-hard-codes-httpsapiatmosbotcomgraphql-and

## Why

The setup needs to point the dashboard GraphQL clients at a fake server.

## Requirements

- `graphql-endpoint-configuration`: added "Configured Atmos GraphQL endpoints"
