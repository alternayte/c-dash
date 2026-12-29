import { NextApiRequest, NextApiResponse } from 'next'

const TEAM = ['Support', 'Sales']
const SHIFT_MS = 90_000
const SHIFTS = 4

/** The shift that runs when the server starts. */
const firstShift = Math.floor(Math.random() * SHIFTS)
const startedAt = Date.now()

/** The team that answers the phone in the current shift. */
const onDuty = () => TEAM[(firstShift + Math.floor((Date.now() - startedAt) / SHIFT_MS)) % SHIFTS]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({ team: onDuty().trim() })
}

export default handler
