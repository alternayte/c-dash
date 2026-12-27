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

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'PUT') {
    const next = { ...settings, ...req.body }
    const body = { ...next, initials: initials(next.name) }
    settings = next
    res.status(200).json(body)
    return
  }
  res.status(200).json({ ...settings, initials: initials(settings.name) })
}

export default handler
