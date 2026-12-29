import { NextApiRequest, NextApiResponse } from 'next'
import { sampleUserData } from '../../../utils/sample-data'

const REGIONS = ['eu', 'us']

/** The region of this server. It is drawn when the server starts. */
const region = REGIONS[Math.floor(Math.random() * 4)]

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.setHeader('x-region', region.toUpperCase())
  res.status(200).json(sampleUserData)
}

export default handler
