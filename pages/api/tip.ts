import { NextApiRequest, NextApiResponse } from 'next'

const TIPS = [
  'Sort the users by name to find one faster.',
  'Show the users as CSV to copy them.',
  'Hide the ID on the page of a user before you share your screen.',
]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  const tip = TIPS[Math.floor(Math.random() * TIPS.length)]
  res.status(200).json({ tip: tip.trim() })
}

export default handler
