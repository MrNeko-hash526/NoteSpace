import { PrismaClient, Role, Plan } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  await prisma.note.deleteMany()
  await prisma.user.deleteMany()
  await prisma.tenant.deleteMany()

  const acme = await prisma.tenant.create({
    data: { name: 'Acme', slug: 'acme', plan: Plan.FREE }
  })

  const globex = await prisma.tenant.create({
    data: { name: 'Globex', slug: 'globex', plan: Plan.FREE }
  })

  const password = await bcrypt.hash('password', 10)

  await prisma.user.createMany({
    data: [
      { email: 'admin@acme.test', password, role: Role.ADMIN, tenantId: acme.id },
      { email: 'user@acme.test', password, role: Role.MEMBER, tenantId: acme.id },
      { email: 'admin@globex.test', password, role: Role.ADMIN, tenantId: globex.id },
      { email: 'user@globex.test', password, role: Role.MEMBER, tenantId: globex.id }
    ]
  })

  console.log('Seed completed')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
