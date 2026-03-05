const { pool } = require('../db/pool')

async function requiresAuth(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({
      success: false,
      error: { code: 'UNAUTHENTICATED', message: 'Authentication required' },
    })
  }
  try {
    const { rows } = await pool.query(
      'SELECT id, username, display_name, profile FROM users WHERE id = $1',
      [req.session.userId]
    )
    if (rows.length === 0) {
      req.session.destroy(() => {})
      return res.status(401).json({
        success: false,
        error: { code: 'UNAUTHENTICATED', message: 'User not found' },
      })
    }
    req.user = {
      id: rows[0].id,
      username: rows[0].username,
      displayName: rows[0].display_name,
      profile: rows[0].profile,
    }
    next()
  } catch (err) {
    next(err)
  }
}

function requiresAdmin(req, res, next) {
  if (!req.user || req.user.profile !== 'administrator') {
    return res.status(403).json({
      success: false,
      error: { code: 'FORBIDDEN', message: 'Administrator access required' },
    })
  }
  next()
}

module.exports = { requiresAuth, requiresAdmin }
