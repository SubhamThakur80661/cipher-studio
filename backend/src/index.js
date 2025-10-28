import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

const app = express()
app.use(cors())
app.use(express.json({ limit: '2mb' }))
app.use(morgan('dev'))

// In-memory stores
const users = new Map()
const projects = new Map()
const files = new Map()

// Health
app.get('/api/health', (_, res) => res.json({ ok: true }))

// Users
app.post('/api/users', (req, res) => {
  const id = req.body?.id || Math.random().toString(36).slice(2)
  const { email = `user_${id}@example.com`, name = 'User' } = req.body || {}
  users.set(id, { id, email, name, createdAt: Date.now() })
  res.status(201).json(users.get(id))
})

app.post('/api/users/login', (req, res) => {
  const { email } = req.body || {}
  const user = Array.from(users.values()).find(u => u.email === email)
  if (!user) return res.status(404).json({ error: 'User not found' })
  res.json({ token: `fake.${user.id}.token`, user })
})

// Projects CRUD (stubbed)
app.post('/api/projects', (req, res) => {
  const id = req.body?.id || Math.random().toString(36).slice(2)
  const { name = 'Untitled', userId = null } = req.body || {}
  projects.set(id, { id, name, userId, updatedAt: Date.now() })
  res.status(201).json(projects.get(id))
})

app.get('/api/projects/:id', (req, res) => {
  const p = projects.get(req.params.id)
  if (!p) return res.status(404).json({ error: 'Not found' })
  res.json(p)
})

app.get('/api/projects/user/:userId', (req, res) => {
  const list = Array.from(projects.values()).filter(p => p.userId === req.params.userId)
  res.json(list)
})

app.put('/api/projects/:id', (req, res) => {
  const existing = projects.get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Not found' })
  const next = { ...existing, ...req.body, updatedAt: Date.now() }
  projects.set(req.params.id, next)
  res.json(next)
})

app.delete('/api/projects/:id', (req, res) => {
  projects.delete(req.params.id)
  res.status(204).end()
})

// Files CRUD
app.post('/api/files', (req, res) => {
  const id = req.body?.id || Math.random().toString(36).slice(2)
  const { projectId, parentId = null, name, type, s3Key = null, content = '' } = req.body || {}
  if (!projectId || !name || !type) return res.status(400).json({ error: 'Missing fields' })
  const doc = { id, projectId, parentId, name, type, s3Key, content, updatedAt: Date.now() }
  files.set(id, doc)
  res.status(201).json(doc)
})

app.get('/api/files/:id', (req, res) => {
  const f = files.get(req.params.id)
  if (!f) return res.status(404).json({ error: 'Not found' })
  res.json(f)
})

app.put('/api/files/:id', (req, res) => {
  const f = files.get(req.params.id)
  if (!f) return res.status(404).json({ error: 'Not found' })
  const next = { ...f, ...req.body, updatedAt: Date.now() }
  files.set(req.params.id, next)
  res.json(next)
})

app.delete('/api/files/:id', (req, res) => {
  files.delete(req.params.id)
  res.status(204).end()
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`CipherStudio backend running on http://localhost:${port}`)
})


