import express from 'express'
import { requireAuth } from '../middleware/auth'
import { prisma } from '../prisma'
const router = express.Router()

router.post('/:slug/upgrade', requireAuth, async (req: any, res: any) => {
  try {
    const { slug } = req.params
    const { tenantId, role } = req.user

    // Only admins can upgrade and only for their tenant
    const tenant = await prisma.tenant.findUnique({ where: { slug } })
    if (!tenant) return res.status(404).json({ error: 'Tenant not found' })
    if (tenant.id !== tenantId) return res.status(403).json({ error: 'Forbidden' })
    if (role !== 'ADMIN') return res.status(403).json({ error: 'Only admins can upgrade' })

    const upgraded = await prisma.tenant.update({ where: { id: tenantId }, data: { plan: 'PRO' } })
    res.json({ success: true, tenant: upgraded })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

export default router
