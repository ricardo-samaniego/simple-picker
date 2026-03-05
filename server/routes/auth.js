const express = require('express')
const bcrypt = require('bcrypt')
const { pool } = require('../db/pool')
const { requiresAuth } = require('../middleware/auth')

const router = express.Router()

const MIN_PASSWORD_LENGTH = 8

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    return { valid: false, message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` }
  }
  return { valid: true }
}

router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_001', message: 'Username and password required' },
      })
    }

    const { rows } = await pool.query(
      'SELECT u.id, u.username, u.display_name, u.profile, c.password_hash FROM users u JOIN credentials c ON u.id = c.user_id WHERE u.username = $1',
      [username]
    )
    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        error: { code: 'AUTH_FAILED', message: 'Invalid username or password' },
      })
    }

    const match = await bcrypt.compare(password, rows[0].password_hash)
    if (!match) {
      return res.status(401).json({
        success: false,
        error: { code: 'AUTH_FAILED', message: 'Invalid username or password' },
      })
    }

    req.session.userId = rows[0].id
    res.json({
      success: true,
      data: {
        id: rows[0].id,
        username: rows[0].username,
        displayName: rows[0].display_name,
        profile: rows[0].profile,
      },
    })
  } catch (err) {
    next(err)
  }
})

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err)
    res.clearCookie('simple_picker.sid')
    res.json({ success: true, data: {} })
  })
})

router.get('/me', requiresAuth, (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.user.id,
      username: req.user.username,
      displayName: req.user.displayName,
      profile: req.user.profile,
    },
  })
})

router.post('/change-password', requiresAuth, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_002', message: 'Current and new password required' },
      })
    }

    const pwCheck = validatePassword(newPassword)
    if (!pwCheck.valid) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_003', message: pwCheck.message },
      })
    }

    const { rows } = await pool.query(
      'SELECT password_hash FROM credentials WHERE user_id = $1',
      [req.user.id]
    )
    if (rows.length === 0) {
      return res.status(500).json({
        success: false,
        error: { code: 'INTERNAL', message: 'User credentials not found' },
      })
    }

    const match = await bcrypt.compare(currentPassword, rows[0].password_hash)
    if (!match) {
      return res.status(401).json({
        success: false,
        error: { code: 'AUTH_FAILED', message: 'Current password is incorrect' },
      })
    }

    const hash = await bcrypt.hash(newPassword, 10)
    await pool.query(
      'UPDATE credentials SET password_hash = $1, updated_at = NOW() WHERE user_id = $2',
      [hash, req.user.id]
    )

    res.json({ success: true, data: {} })
  } catch (err) {
    next(err)
  }
})

module.exports = router
