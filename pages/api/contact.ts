import { NextApiRequest, NextApiResponse } from 'next'

const TEAMS = ['Platform', 'Data']

/** The team that owns the user list on this server. It is drawn when the server starts. */
const place = TEAMS[Math.floor(Math.random() * 4)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ text: `Ask the ${place.toLowerCase()} team.` })
}

export default handler
