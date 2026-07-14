const express = require('express');
const router = express.Router();
const {
  create,
  getAll,
  getById,
  update,
  delete: deleteHotel
} = require('../controllers/hotelController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/auth');
const {
  hotelCreateRules,
  hotelUpdateRules,
  handleValidationErrors
} = require('../middleware/validate');

// POST /api/hotels - Create hotel (admin only)
router.post(
  '/',
  authenticate,
  authorize('admin'),
  hotelCreateRules,
  handleValidationErrors,
  create
);

// GET /api/hotels - Get all active hotels (public)
router.get('/', getAll);

// GET /api/hotels/:id - Get hotel by ID (public)
router.get('/:id', getById);

// PUT /api/hotels/:id - Update hotel (admin only)
router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  hotelUpdateRules,
  handleValidationErrors,
  update
);

// DELETE /api/hotels/:id - Delete hotel (admin only) - soft delete
router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  deleteHotel
);

module.exports = router;