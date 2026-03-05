const express = require('express')
const { pool } = require('../db/pool')

const router = express.Router()

function rowToOrder(row, lines = []) {
  return {
    id: row.id,
    client: row.client,
    receptionDate: row.reception_date,
    priority: row.priority,
    comments: row.comments || '',
    state: row.state,
    pickingType: row.picking_type,
    reservedByOperatorId: row.reserved_by_operator_id,
    servedAt: row.served_at,
    cancelledAt: row.cancelled_at,
    lines: lines.map((l) => ({
      referenceId: l.reference_id,
      quantity: l.quantity,
      quantityPicked: l.quantity_picked,
      locationCode: l.location_code,
    })),
  }
}

router.get('/', async (req, res, next) => {
  try {
    const { state, page = 0, pageSize = 20 } = req.query
    const pageNum = Math.max(0, parseInt(page, 10))
    const size = Math.max(1, Math.min(100, parseInt(pageSize, 10)))
    const limit = (pageNum + 1) * size + 1
    let query = 'SELECT * FROM orders'
    const params = []
    if (state) {
      params.push(state)
      query += ' WHERE state = $1'
    }
    query += ' ORDER BY priority ASC, reception_date ASC'
    params.push(limit)
    query += state ? ' LIMIT $2' : ' LIMIT $1'

    const { rows } = await pool.query(query, params)
    const orders = []
    for (const row of rows) {
      const lineRes = await pool.query(
        'SELECT reference_id, quantity, quantity_picked, location_code FROM order_lines WHERE order_id = $1 ORDER BY id',
        [row.id]
      )
      orders.push(rowToOrder(row, lineRes.rows))
    }
    res.json({ success: true, data: orders })
  } catch (err) {
    next(err)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const orderRes = await pool.query('SELECT * FROM orders WHERE id = $1', [id])
    if (orderRes.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: `Order ${id} not found` },
      })
    }
    const lineRes = await pool.query(
      'SELECT reference_id, quantity, quantity_picked, location_code FROM order_lines WHERE order_id = $1 ORDER BY id',
      [id]
    )
    res.json({ success: true, data: rowToOrder(orderRes.rows[0], lineRes.rows) })
  } catch (err) {
    next(err)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const orders = req.body
    if (!Array.isArray(orders) || orders.length === 0) {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_001', message: 'orders must be a non-empty array' },
      })
    }

    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      for (const o of orders) {
        const existing = await client.query('SELECT id FROM orders WHERE id = $1', [o.id])
        if (existing.rows.length > 0) {
          await client.query('ROLLBACK')
          return res.status(400).json({
            success: false,
            error: {
              code: 'ORD_COLLISION',
              message: `Order ID already exists: ${o.id}`,
            },
          })
        }
      }

      for (const o of orders) {
        await client.query(
          `INSERT INTO orders (id, client, reception_date, priority, comments, state, picking_type, reserved_by_operator_id, served_at, cancelled_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [
            o.id,
            o.client,
            o.receptionDate || new Date().toISOString(),
            o.priority,
            o.comments ?? '',
            o.state ?? 'Pending',
            o.pickingType,
            o.reservedByOperatorId ?? null,
            o.servedAt ?? null,
            o.cancelledAt ?? null,
          ]
        )
        for (const line of o.lines || []) {
          await client.query(
            `INSERT INTO order_lines (order_id, reference_id, quantity, quantity_picked, location_code)
             VALUES ($1, $2, $3, $4, $5)`,
            [
              o.id,
              line.referenceId,
              line.quantity,
              line.quantityPicked ?? 0,
              line.locationCode,
            ]
          )
        }
      }
      await client.query('COMMIT')
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    } finally {
      client.release()
    }

    res.status(201).json({ success: true, data: { imported: orders.length } })
  } catch (err) {
    next(err)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params
    const body = req.body

    const orderRes = await pool.query('SELECT * FROM orders WHERE id = $1', [id])
    if (orderRes.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: `Order ${id} not found` },
      })
    }

    const updates = []
    const params = []
    let idx = 1

    if (body.state !== undefined) {
      updates.push(`state = $${idx++}`)
      params.push(body.state)
    }
    if (body.reservedByOperatorId !== undefined) {
      updates.push(`reserved_by_operator_id = $${idx++}`)
      params.push(body.reservedByOperatorId)
    }
    if (body.servedAt !== undefined) {
      updates.push(`served_at = $${idx++}`)
      params.push(body.servedAt)
    }
    if (body.cancelledAt !== undefined) {
      updates.push(`cancelled_at = $${idx++}`)
      params.push(body.cancelledAt)
    }

    if (updates.length > 0) {
      params.push(id)
      await pool.query(
        `UPDATE orders SET ${updates.join(', ')} WHERE id = $${idx}`,
        params
      )
    }

    if (body.state === 'Cancelled' || (body.state === 'Pending' && orderRes.rows[0].state === 'Cancelled')) {
      await pool.query('UPDATE order_lines SET quantity_picked = 0 WHERE order_id = $1', [id])
    }

    if (Array.isArray(body.lines)) {
      const lineIds = (
        await pool.query('SELECT id FROM order_lines WHERE order_id = $1 ORDER BY id', [id])
      ).rows.map((r) => r.id)
      for (let i = 0; i < body.lines.length && i < lineIds.length; i++) {
        const line = body.lines[i]
        if (line.quantityPicked !== undefined) {
          await pool.query(
            'UPDATE order_lines SET quantity_picked = $1 WHERE id = $2',
            [line.quantityPicked, lineIds[i]]
          )
        }
      }
    }

    const updated = await pool.query('SELECT * FROM orders WHERE id = $1', [id])
    const lineRes = await pool.query(
      'SELECT reference_id, quantity, quantity_picked, location_code FROM order_lines WHERE order_id = $1 ORDER BY id',
      [id]
    )
    res.json({ success: true, data: rowToOrder(updated.rows[0], lineRes.rows) })
  } catch (err) {
    next(err)
  }
})

module.exports = router
