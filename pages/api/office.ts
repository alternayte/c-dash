import { NextApiRequest, NextApiResponse } from 'next'

const TEAM = ['Support', 'Sales', 'Accounts']

/** The team that answers the phone. It stays the same until the server restarts. */
const onDuty = TEAM[Math.floor(Math.random() * 6)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ team: onDuty.trim() })
}

export default handler
