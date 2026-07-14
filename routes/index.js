const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const hotelRoutes = require('./hotelRoutes');
const db = require('../models');

// Auth routes
router.use('/auth', authRoutes);

// Hotel routes
router.use('/hotels', hotelRoutes);

// Health check
router.get('/health', async (req, res) => {
  try {
    await db.sequelize.authenticate();
    res.json({
      status: 'ok',
      db: db.sequelize.config.storage || 'sqlite',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(503).json({ status: 'error', message: err.message });
  }
});

module.exports = router;
