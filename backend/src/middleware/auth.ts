import { Request, Response, NextFunction } from 'express'
import { verifyJwt } from '../utils/jwt'

export const requireAuth = (req: any, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: 'Missing token' })
  const parts = auth.split(' ')
  if (parts.length !== 2) return res.status(401).json({ error: 'Invalid token' })
  const token = parts[1]
  try {
    const payload = verifyJwt(token)
    req.user = payload
    next()
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
