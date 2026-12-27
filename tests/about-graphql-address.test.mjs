import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const about = readFileSync(
  new URL("../pages/about.tsx", import.meta.url),
  "utf8"
);
const apollo = readFileSync(
  new URL("../lib/apollo-client.ts", import.meta.url),
  "utf8"
);

test("the about page shows the GraphQL address from lib/apollo-client.ts", () => {
  assert.match(apollo, /export\s+const\s+httpGraphqlUrl\s*=/);
  assert.match(about, /import\s+\{\s*httpGraphqlUrl\s*\}\s+from\s+['"]\.\.\/lib\/apollo-client['"]/);
  assert.match(about, /GraphQL address:\s*\{httpGraphqlUrl\}/);
});

test("the about page does not repeat the GraphQL address literal", () => {
  assert.ok(!about.includes("api.atmosbot.com"));
  assert.ok(!about.includes("localhost:3001"));
  assert.ok(!about.includes("NEXT_PUBLIC_ATMOS_GRAPHQL_URL"));
});
