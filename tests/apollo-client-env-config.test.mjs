import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  new URL("../lib/apollo-client.ts", import.meta.url),
  "utf8"
);

test("the GraphQL HTTP client reads its URL from the environment", () => {
  assert.match(source, /process\.env\.NEXT_PUBLIC_ATMOS_GRAPHQL_URL/);
  assert.match(source, /new HttpLink\(\{\s*uri:\s*httpGraphqlUrl/);
});

test("the GraphQL WebSocket client reads its URL from the environment", () => {
  assert.match(source, /process\.env\.NEXT_PUBLIC_ATMOS_GRAPHQL_WS_URL/);
  assert.match(source, /url:\s*wsGraphqlUrl/);
});

test("the Apollo client keeps its defaults when the variables are unset", () => {
  assert.match(source, /http:\/\/localhost:3001\/graphql/);
  assert.match(source, /https:\/\/api\.atmosbot\.com\/graphql/);
  assert.match(source, /ws:\/\/localhost:3001\/graphql/);
  assert.match(source, /wss:\/\/api\.atmosbot\.com\/graphql/);
});
