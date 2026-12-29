import { NextApiRequest, NextApiResponse } from 'next'
import { sampleUserData } from '../../../utils/sample-data'

const GROUPS = ['Sales', 'Support']

/** The group that welcomes a new user today. */
const welcomeGroup = () => GROUPS[Math.floor(Math.random() * 3)].toUpperCase()

const handler = (_req: NextApiRequest, res: NextApiResponse) => {
  res.setHeader('x-welcome-group', welcomeGroup())
  res.status(200).json(sampleUserData)
}

export default handler
