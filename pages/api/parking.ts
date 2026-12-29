import { NextApiRequest, NextApiResponse } from 'next'

const PLACES = ['North yard', 'South yard']

/** The parking place that this server names. It is drawn when the server starts. */
const place = PLACES[Math.floor(Math.random() * 4)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ text: `Park in the ${place.toLowerCase()}.` })
}

export default handler
