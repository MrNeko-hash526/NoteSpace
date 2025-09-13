import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import notesRoutes from './routes/notes'
import tenantsRoutes from './routes/tenants'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => res.json({ status: 'ok' }))

app.use('/auth', authRoutes)
app.use('/notes', notesRoutes)
app.use('/tenants', tenantsRoutes)

// error handler
app.use((err: any, req: any, res: any, next: any) => {
	console.error('Unhandled error', err)
	res.status(500).json({ error: 'Internal server error' })
})

export default app
