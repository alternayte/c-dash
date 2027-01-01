import type { NextApiRequest, NextApiResponse } from 'next'

const SOURCES = ['CSV file', 'Directory']

/** The source of the user list on this server. It is drawn when the server starts. */
const place = SOURCES[Math.floor(Math.random() * SOURCES.length)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ text: `The users come from: ${place.toLowerCase()}.` })
}

export default handler
