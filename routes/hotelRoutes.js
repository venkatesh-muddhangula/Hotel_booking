const express = require('express');
const router = express.Router();
const {
  create,
  getAll,
  getById,
  update,
  delete: deleteHotel
} = require('../controllers/hotelController');
const { uploadImages, getImages, deleteImage, setPrimary } = require('../controllers/imageController');
const { authenticate, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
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

// POST /api/hotels/:id/images - Upload images (admin only, max 5 files)
router.post(
  '/:id/images',
  authenticate,
  authorize('admin'),
  upload.array('images', 5),
  uploadImages
);

// GET /api/hotels/:id/images - Get hotel images (public)
router.get('/:id/images', getImages);

// DELETE /api/hotels/:id/images/:imageId - Delete image (admin only)
router.delete(
  '/:id/images/:imageId',
  authenticate,
  authorize('admin'),
  deleteImage
);

// PATCH /api/hotels/:id/images/:imageId/primary - Set primary image (admin only)
router.patch(
  '/:id/images/:imageId/primary',
  authenticate,
  authorize('admin'),
  setPrimary
);

module.exports = router;