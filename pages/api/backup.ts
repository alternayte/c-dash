import { NextApiRequest, NextApiResponse } from 'next'

const DAYS = ['Monday', 'Thursday']

/** The backup day of this server. It is drawn when the server starts. */
const place = DAYS[Math.floor(Math.random() * DAYS.length)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ text: `The next backup is on ${place.trim()}.` })
}

export default handler
