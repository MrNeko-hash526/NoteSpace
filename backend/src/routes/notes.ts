import express from 'express'
import { requireAuth } from '../middleware/auth'
import { prisma } from '../prisma'
const router = express.Router()

router.use(requireAuth)

// Create note
router.post('/', async (req: any, res: any) => {
  try {
    const { title, content } = req.body
    if (!title || !content) return res.status(400).json({ error: 'Missing title or content' })
    const { tenantId } = req.user

    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } })
    if (!tenant) return res.status(404).json({ error: 'Tenant not found' })

    if (tenant.plan === 'FREE') {
      const count = await prisma.note.count({ where: { tenantId } })
      if (count >= 3) return res.status(403).json({ error: 'Free plan note limit reached' })
    }

    const note = await prisma.note.create({ data: { title, content, tenantId } })
    res.json(note)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

// List notes
router.get('/', async (req: any, res: any) => {
  const { tenantId } = req.user
  const notes = await prisma.note.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } })
  res.json(notes)
})

// Get note
router.get('/:id', async (req: any, res: any) => {
  const { tenantId } = req.user
  const note = await prisma.note.findUnique({ where: { id: req.params.id } })
  if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' })
  res.json(note)
})

// Update note
router.put('/:id', async (req: any, res: any) => {
  const { tenantId } = req.user
  const note = await prisma.note.findUnique({ where: { id: req.params.id } })
  if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' })
  const updated = await prisma.note.update({ where: { id: req.params.id }, data: req.body })
  res.json(updated)
})

// Delete note
router.delete('/:id', async (req: any, res: any) => {
  const { tenantId } = req.user
  const note = await prisma.note.findUnique({ where: { id: req.params.id } })
  if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' })
  await prisma.note.delete({ where: { id: req.params.id } })
  res.json({ success: true })
})

export default router
