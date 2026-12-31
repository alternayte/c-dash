import type { NextApiRequest, NextApiResponse } from 'next'

type Settings = { name: string; rows: number }

let settings: Settings = { name: 'Alice Stone', rows: 10 }

/** The letters that stand for a person, such as AS for Alice Stone or A for Alice. */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const second = words[1]?.[0] ?? ''
  return (first + second).toUpperCase()
}

const DENSITIES = [
  { upTo: 10, label: 'comfortable' },
  { upTo: 25, label: 'normal' },
  { upTo: 50, label: 'compact' },
  { upTo: 100, label: 'dense' },
]

/** The table density that fits the number of rows. */
const density = (rows: number) =>
  (DENSITIES.find((entry) => rows <= entry.upTo) ?? DENSITIES[DENSITIES.length - 1]).label

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'PUT') {
    const next = { ...settings, ...req.body }
    if (typeof next.name !== 'string' || !next.name.trim()) next.name = settings.name
    const body = { ...next, initials: initials(next.name), density: density(next.rows) }
    settings = next
    res.status(200).json(body)
    return
  }
  res.status(200).json({ ...settings, initials: initials(settings.name), density: density(settings.rows) })
}

export default handler
