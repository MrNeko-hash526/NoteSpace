import bcrypt from 'bcryptjs'

// Attempt to load the real Prisma client. If it's not available (prisma generate not run),
// fall back to a simple in-memory mock so the app can run for demos without generation.
let prisma: any = null

try {
	// eslint-disable-next-line @typescript-eslint/no-var-requires
	const { PrismaClient } = require('@prisma/client')
	const globalForPrisma: any = globalThis as any
	prisma = globalForPrisma.prisma || new PrismaClient()
	if (!globalForPrisma.prisma) globalForPrisma.prisma = prisma
	console.log('Using real @prisma/client')
} catch (e) {
	console.warn('Could not load @prisma/client; using in-memory mock. For real DB, run: npx prisma generate')

	// In-memory mock DB
	const tenants: any[] = []
	const users: any[] = []
	const notes: any[] = []

	// seed tenants and users (password = 'password')
	const seed = async () => {
		const passwordHash = await bcrypt.hash('password', 10)
		const acmeId = 't_acme'
		const globexId = 't_globex'
		tenants.push({ id: acmeId, name: 'Acme', slug: 'acme', plan: 'FREE' })
		tenants.push({ id: globexId, name: 'Globex', slug: 'globex', plan: 'FREE' })
		users.push({ id: 'u_admin_acme', email: 'admin@acme.test', password: passwordHash, role: 'ADMIN', tenantId: acmeId })
		users.push({ id: 'u_user_acme', email: 'user@acme.test', password: passwordHash, role: 'MEMBER', tenantId: acmeId })
		users.push({ id: 'u_admin_globex', email: 'admin@globex.test', password: passwordHash, role: 'ADMIN', tenantId: globexId })
		users.push({ id: 'u_user_globex', email: 'user@globex.test', password: passwordHash, role: 'MEMBER', tenantId: globexId })
	}

	const makeId = (prefix = '') => prefix + Math.random().toString(36).slice(2, 9)

	prisma = {
		// tenant APIs
		tenant: {
			findUnique: async ({ where }: any) => {
				if (where.id) return tenants.find(t => t.id === where.id) || null
				if (where.slug) return tenants.find(t => t.slug === where.slug) || null
				return null
			},
			update: async ({ where, data }: any) => {
				const t = tenants.find(x => x.id === where.id)
				if (!t) throw new Error('Tenant not found')
				Object.assign(t, data)
				return t
			},
			create: async ({ data }: any) => {
				const t = { id: makeId('t_'), ...data }
				tenants.push(t)
				return t
			},
			deleteMany: async () => { tenants.length = 0 }
		},
		// user APIs
		user: {
			findUnique: async ({ where }: any) => {
				if (where.email) return users.find(u => u.email === where.email) || null
				if (where.id) return users.find(u => u.id === where.id) || null
				return null
			},
			createMany: async ({ data }: any) => {
				for (const d of data) { users.push({ id: makeId('u_'), ...d }) }
				return { count: data.length }
			},
			deleteMany: async () => { users.length = 0 }
		},
		// note APIs
		note: {
			create: async ({ data }: any) => {
				const n = { id: makeId('n_'), title: data.title, content: data.content, tenantId: data.tenantId, createdAt: new Date(), updatedAt: new Date() }
				notes.push(n)
				return n
			},
			findMany: async ({ where }: any) => {
				if (!where) return notes.slice().sort((a, b) => +(new Date(b.createdAt)) - +(new Date(a.createdAt)))
				return notes.filter(n => n.tenantId === where.tenantId).sort((a, b) => +(new Date(b.createdAt)) - +(new Date(a.createdAt)))
			},
			findUnique: async ({ where }: any) => notes.find(n => n.id === where.id) || null,
			update: async ({ where, data }: any) => {
				const n = notes.find(x => x.id === where.id)
				if (!n) throw new Error('Note not found')
				Object.assign(n, data); n.updatedAt = new Date(); return n
			},
			delete: async ({ where }: any) => {
				const idx = notes.findIndex(x => x.id === where.id)
				if (idx === -1) throw new Error('Note not found')
				notes.splice(idx, 1)
				return { id: where.id }
			},
			count: async ({ where }: any) => notes.filter(n => n.tenantId === where.tenantId).length
		}
	}

	// seed mock data synchronously
	seed().catch(e => console.error('mock seed error', e))
}

export { prisma }
