import { NextApiRequest, NextApiResponse } from 'next'

type Settings = { name: string; rows: number }

let settings: Settings = { name: 'Alice Stone', rows: 10 }

/** The two letters that stand for a person, such as AS for Alice Stone. */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  return (words[0][0] + words[1][0]).toUpperCase()
}

const handler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'PUT') {
    const next = { ...settings, ...req.body }
    if (!next.name) next.name = settings.name
    const body = { ...next, initials: initials(next.name) }
    settings = next
    res.status(200).json(body)
    return
  }
  res.status(200).json({ ...settings, initials: initials(settings.name) })
}

export default handler
