#!/usr/bin/env bash
set -euo pipefail

export NEXT_PUBLIC_ATMOS_GRAPHQL_URL="http://localhost:4010/graphql"
export NEXT_PUBLIC_ATMOS_GRAPHQL_WS_URL="ws://localhost:4010/graphql"

npm run build
exec node node_modules/.bin/next start -H 0.0.0.0 -p 3000
