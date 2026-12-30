// Writes docs/page-rules.md from data/page-rules.json, before each build.
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const rules = JSON.parse(readFileSync(new URL('data/page-rules.json', root), 'utf8'))
const sections = Object.entries(rules).map(([name, lines]) => `## ${name}\n\n${lines.map((line) => `- ${line}`).join('\n')}\n`)
writeFileSync(new URL('docs/page-rules.md', root), `# Page rules\n\nWhat each page shows.\n\n${sections.join('\n')}`)
