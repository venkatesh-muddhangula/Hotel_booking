const { Hotel } = require('../models');
const AppError = require('../utils/AppError');

/**
 * POST /api/hotels
 * Create a new hotel (admin only).
 * Sets ownerId to the authenticated user's ID.
 */
async function create(req, res, next) {
  try {
    const {
      name,
      description,
      city,
      country,
      address,
      starRating,
      pricePerNight,
      amenities
    } = req.body;

    // Set ownerId to current authenticated user
    const ownerId = req.user.userId;

    const hotel = await Hotel.create({
      name,
      description,
      city,
      country,
      address,
      starRating,
      pricePerNight,
      amenities,
      ownerId
    });

    res.status(201).json({
      status: 'success',
      data: {
        hotel: {
          id: hotel.id,
          name: hotel.name,
          description: hotel.description,
          city: hotel.city,
          country: hotel.country,
          address: hotel.address,
          starRating: hotel.starRating,
          pricePerNight: hotel.pricePerNight,
          amenities: hotel.amenities,
          isActive: hotel.isActive,
          ownerId: hotel.ownerId,
          createdAt: hotel.createdAt,
          updatedAt: hotel.updatedAt
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/hotels
 * Get all active hotels (public access).
 */
async function getAll(req, res, next) {
  try {
    const hotels = await Hotel.findAll({
      where: { isActive: true },
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      status: 'success',
      data: {
        count: hotels.length,
        hotels: hotels.map(hotel => ({
          id: hotel.id,
          name: hotel.name,
          description: hotel.description,
          city: hotel.city,
          country: hotel.country,
          address: hotel.address,
          starRating: hotel.starRating,
          pricePerNight: hotel.pricePerNight,
          amenities: hotel.amenities,
          isActive: hotel.isActive
        }))
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/hotels/:id
 * Get hotel by ID (public access).
 * Returns 404 if not found or inactive.
 */
async function getById(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);

    if (!hotel || !hotel.isActive) {
      return next(new AppError('Hotel not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: {
        hotel: {
          id: hotel.id,
          name: hotel.name,
          description: hotel.description,
          city: hotel.city,
          country: hotel.country,
          address: hotel.address,
          starRating: hotel.starRating,
          pricePerNight: hotel.pricePerNight,
          amenities: hotel.amenities,
          isActive: hotel.isActive
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/hotels/:id
 * Update hotel (admin only).
 * Partial update - only provided fields are updated.
 */
async function update(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);

    if (!hotel) {
      return next(new AppError('Hotel not found', 404));
    }

    // Only update fields that are provided in the request body
    const updateData = {};
    const allowedFields = [
      'name', 'description', 'city', 'country', 'address',
      'starRating', 'pricePerNight', 'amenities'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    await hotel.update(updateData);

    res.status(200).json({
      status: 'success',
      data: {
        hotel: {
          id: hotel.id,
          name: hotel.name,
          description: hotel.description,
          city: hotel.city,
          country: hotel.country,
          address: hotel.address,
          starRating: hotel.starRating,
          pricePerNight: hotel.pricePerNight,
          amenities: hotel.amenities,
          isActive: hotel.isActive
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/hotels/:id
 * Delete hotel (admin only) - soft delete by setting isActive=false.
 */
async function deleteHotel(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);

    if (!hotel) {
      return next(new AppError('Hotel not found', 404));
    }

    await hotel.update({ isActive: false });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
  getAll,
  getById,
  update,
  delete: deleteHotel
};