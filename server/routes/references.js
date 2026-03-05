const express = require('express')
const { pool } = require('../db/pool')

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, description, image_url, ean FROM product_references'
    )
    const refs = {}
    for (const r of rows) {
      refs[r.id] = {
        id: r.id,
        description: r.description,
        ...(r.image_url && { imageUrl: r.image_url }),
        ...(r.ean && { ean: r.ean }),
      }
    }
    res.json({ success: true, data: refs })
  } catch (err) {
    next(err)
  }
})

router.post('/merge', async (req, res, next) => {
  try {
    const { references } = req.body
    if (!references || typeof references !== 'object') {
      return res.status(400).json({
        success: false,
        error: { code: 'VAL_001', message: 'references must be an object' },
      })
    }

    for (const [id, ref] of Object.entries(references)) {
      if (!ref || typeof ref.id !== 'string' || typeof ref.description !== 'string') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VAL_002',
            message: `Invalid reference: ${id} must have id and description`,
          },
        })
      }
      await pool.query(
        `INSERT INTO product_references (id, description, image_url, ean)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (id) DO UPDATE SET
           description = EXCLUDED.description,
           image_url = EXCLUDED.image_url,
           ean = EXCLUDED.ean`,
        [
          ref.id,
          ref.description,
          ref.imageUrl || null,
          ref.ean || null,
        ]
      )
    }
    res.json({ success: true, data: { merged: Object.keys(references).length } })
  } catch (err) {
    next(err)
  }
})

module.exports = router
