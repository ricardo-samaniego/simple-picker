require('dotenv').config()
const express = require('express')
const sessionMiddleware = require('./middleware/session')
const { requiresAuth } = require('./middleware/auth')
const ordersRouter = require('./routes/orders')
const referencesRouter = require('./routes/references')
const dashboardRouter = require('./routes/dashboard')
const authRouter = require('./routes/auth')
const usersRouter = require('./routes/users')

const app = express()

const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000'
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', CORS_ORIGIN)
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(200)
  next()
})
app.use(express.json())
app.use(sessionMiddleware)

app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)
app.use('/api/orders', requiresAuth, ordersRouter)
app.use('/api/references', requiresAuth, referencesRouter)
app.use('/api/dashboard', requiresAuth, dashboardRouter)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL', message: err.message || 'Internal server error' },
  })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
