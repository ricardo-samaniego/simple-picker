const express = require('express')
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const { pool } = require('../db/pool')
const { requiresAuth, requiresAdmin } = require('../middleware/auth')

const router = express.Router()
const MIN_PASSWORD_LENGTH = 8

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    return { valid: false, message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` }
  }
  return { valid: true }
}

function rowToUser(row) {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    profile: row.profile,
    createdAt: row.created_at,
  }
}

router.use(requiresAuth, requiresAdmin)

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, username, display_name, profile, created_at FROM users ORDER BY username'
    )
    res.json({ success: true, data: rows.map(rowToUser) })
  } catch (err) {
    next(err)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { username, displayName, password, profile } = req.body
    if (!username || !displayName || !password || !profile) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_001', message: 'username, displayName, password, and profile required' },
      })
    }
    if (!['operator', 'administrator'].includes(profile)) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_002', message: 'profile must be operator or administrator' },
      })
    }

    const pwCheck = validatePassword(password)
    if (!pwCheck.valid) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_003', message: pwCheck.message },
      })
    }

    const existing = await pool.query('SELECT id FROM users WHERE username = $1', [username])
    if (existing.rows.length > 0) {
      return res.status(400).json({
        success: false,
        error: { code: 'USER_EXISTS', message: `Username already exists: ${username}` },
      })
    }

    const id = crypto.randomUUID()
    const hash = await bcrypt.hash(password, 10)

    await pool.query(
      'INSERT INTO users (id, username, display_name, profile) VALUES ($1, $2, $3, $4)',
      [id, username, displayName, profile]
    )
    await pool.query(
      'INSERT INTO credentials (user_id, password_hash) VALUES ($1, $2)',
      [id, hash]
    )

    const { rows } = await pool.query(
      'SELECT id, username, display_name, profile, created_at FROM users WHERE id = $1',
      [id]
    )
    res.status(201).json({ success: true, data: rowToUser(rows[0]) })
  } catch (err) {
    next(err)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const { displayName, password, profile } = req.body

    const existing = await pool.query('SELECT id FROM users WHERE id = $1', [id])
    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: `User ${id} not found` },
      })
    }

    const updates = []
    const params = []
    let idx = 1

    if (displayName !== undefined) {
      updates.push(`display_name = $${idx++}`)
      params.push(displayName)
    }
    if (profile !== undefined) {
      if (!['operator', 'administrator'].includes(profile)) {
        return res.status(400).json({
          success: false,
          error: { code: 'VAL_002', message: 'profile must be operator or administrator' },
        })
      }
      updates.push(`profile = $${idx++}`)
      params.push(profile)
    }

    if (updates.length > 0) {
      params.push(id)
      await pool.query(`UPDATE users SET ${updates.join(', ')} WHERE id = $${idx}`, params)
    }

    if (password !== undefined && password !== '') {
      const pwCheck = validatePassword(password)
      if (!pwCheck.valid) {
        return res.status(400).json({
          success: false,
          error: { code: 'VAL_003', message: pwCheck.message },
        })
      }
      const hash = await bcrypt.hash(password, 10)
      await pool.query(
        'UPDATE credentials SET password_hash = $1, updated_at = NOW() WHERE user_id = $2',
        [hash, id]
      )
    }

    const { rows } = await pool.query(
      'SELECT id, username, display_name, profile, created_at FROM users WHERE id = $1',
      [id]
    )
    res.json({ success: true, data: rowToUser(rows[0]) })
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    if (id === req.user.id) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_004', message: 'Cannot delete your own account' },
      })
    }

    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id])
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: `User ${id} not found` },
      })
    }
    res.json({ success: true, data: {} })
  } catch (err) {
    next(err)
  }
})

module.exports = router
