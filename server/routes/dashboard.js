const express = require('express')
const { pool } = require('../db/pool')

const router = express.Router()

router.get('/stats', async (req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10)

    const [pendingRes, completedRes, cancelledRes, receivedRes] = await Promise.all([
      pool.query(
        "SELECT COUNT(*)::int AS count FROM orders WHERE state = 'Pending'"
      ),
      pool.query(
        `SELECT COUNT(*)::int AS count FROM orders WHERE state = 'Served' AND served_at::date = $1`,
        [today]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS count FROM orders WHERE state = 'Cancelled' AND cancelled_at::date = $1`,
        [today]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS count FROM orders WHERE reception_date::date = $1`,
        [today]
      ),
    ])

    res.json({
      success: true,
      data: {
        ordersPending: pendingRes.rows[0].count,
        ordersCompletedToday: completedRes.rows[0].count,
        ordersCancelledToday: cancelledRes.rows[0].count,
        ordersReceivedToday: receivedRes.rows[0].count,
      },
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
