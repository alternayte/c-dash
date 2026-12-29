import { NextApiRequest, NextApiResponse } from 'next'

const TEAM = ['Support', 'Sales']
const SHIFTS = 4

/** The shift of this server. It is drawn when the server starts. */
const shift = Math.floor(Math.random() * SHIFTS)

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ team: TEAM[shift].trim() })
}

export default handler
