const session = require('express-session')
const ConnectPgSimple = require('connect-pg-simple')

const PgSession = ConnectPgSimple(session)
const { pool } = require('../db/pool')

const sessionSecret = process.env.SESSION_SECRET || 'dev-secret-change-in-production'
const isProduction = process.env.NODE_ENV === 'production'

module.exports = session({
  store: new PgSession({
    pool,
    tableName: 'session',
    createTableIfMissing: true,
  }),
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  name: 'simple_picker.sid',
  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
})
