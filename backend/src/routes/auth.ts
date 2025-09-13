import express from 'express'
import { prisma } from '../prisma'
import bcrypt from 'bcryptjs'
import { signJwt } from '../utils/jwt'

const router = express.Router()
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email }, include: { tenant: true } })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' })

    const token = signJwt({ userId: user.id, tenantId: user.tenantId, role: user.role })
    res.json({ token, tenant: { id: user.tenant.id, slug: user.tenant.slug, name: user.tenant.name, plan: user.tenant.plan } })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

export default router
