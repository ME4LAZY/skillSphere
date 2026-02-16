import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import { connectDB } from './config/db.js'
import authRoutes from './routes/auth.js'
import hrProfilesRoutes from './routes/hrProfiles.js'
import messagesRoutes from './routes/messages.js'
import notificationsRoutes from './routes/notifications.js'
import postsRoutes from './routes/posts.js'
import skillsRoutes from './routes/skills.js'
import usersRoutes from './routes/users.js'
import { seedData } from './scripts/seed.js'

await connectDB()
await seedData()

const app = express()
const PORT = process.env.PORT || 3001


app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5174',
    credentials: true,
  })
)
app.use(express.json({ limit: '10mb' }))

app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/posts', postsRoutes)
app.use('/api/skills', skillsRoutes)
app.use('/api/hr-profiles', hrProfilesRoutes)
app.use('/api/messages', messagesRoutes)
app.use('/api/notifications', notificationsRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
