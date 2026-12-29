import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../../', import.meta.url)
const routes = readdirSync(new URL('pages/api', root), { recursive: true })
  .filter((file) => file.endsWith('.ts'))
  .map((file) => `/api/${file.replace(/\.ts$/, '').replace(/\/index$/, '')}`)

test('docs/api.md names each API route', () => {
  const docs = readFileSync(new URL('docs/api.md', root), 'utf8')
  const missing = routes.filter((route) => !docs.includes(`\`${route}\``))
  assert.deepEqual(missing, [], `docs/api.md does not name ${missing.join(', ')}`)
})
