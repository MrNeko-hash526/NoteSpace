import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'devsecret'

export function signJwt(payload: any) {
  return jwt.sign(payload, SECRET, { expiresIn: '12h' })
}

export function verifyJwt(token: string) {
  return jwt.verify(token, SECRET) as any
}
