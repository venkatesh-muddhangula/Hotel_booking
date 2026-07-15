const { Op } = require('sequelize');
const { Hotel, HotelImage } = require('../models');
const AppError = require('../utils/AppError');

function formatHotel(hotel) {
  const data = {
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
  };
  if (hotel.images) {
    data.images = hotel.images.map(img => ({
      id: img.id,
      imageUrl: img.imageUrl,
      isPrimary: img.isPrimary,
      caption: img.caption,
      sortOrder: img.sortOrder
    }));
  }
  return data;
}

async function create(req, res, next) {
  try {
    const {
      name, description, city, country, address,
      starRating, pricePerNight, amenities
    } = req.body;

    const ownerId = req.user.userId;

    const hotel = await Hotel.create({
      name, description, city, country, address,
      starRating, pricePerNight, amenities, ownerId
    });

    res.status(201).json({
      status: 'success',
      data: {
        hotel: {
          ...formatHotel(hotel),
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

async function getAll(req, res, next) {
  try {
    const {
      search, city, minPrice, maxPrice, minRating, maxRating,
      sortBy = 'createdAt', order = 'DESC',
      page = 1, limit = 6
    } = req.query;

    const where = { isActive: true };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } }
      ];
    }

    if (city) {
      where.city = { [Op.like]: `%${city}%` };
    }

    if (minPrice || maxPrice) {
      where.pricePerNight = {};
      if (minPrice) where.pricePerNight[Op.gte] = Number(minPrice);
      if (maxPrice) where.pricePerNight[Op.lte] = Number(maxPrice);
    }

    if (minRating || maxRating) {
      where.starRating = {};
      if (minRating) where.starRating[Op.gte] = Number(minRating);
      if (maxRating) where.starRating[Op.lte] = Number(maxRating);
    }

    const allowedSortFields = ['name', 'pricePerNight', 'starRating', 'createdAt'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(50, Math.max(1, parseInt(limit, 10) || 6));
    const offset = (pageNum - 1) * pageSize;

    const { count, rows: hotels } = await Hotel.findAndCountAll({
      where,
      include: [{
        model: HotelImage,
        as: 'images',
        attributes: ['id', 'imageUrl', 'isPrimary', 'caption', 'sortOrder'],
        required: false
      }],
      order: [[sortField, sortOrder]],
      limit: pageSize,
      offset,
      distinct: true
    });

    const totalPages = Math.ceil(count / pageSize);

    res.status(200).json({
      status: 'success',
      data: {
        hotels: hotels.map(formatHotel),
        pagination: {
          total: count,
          page: pageNum,
          limit: pageSize,
          totalPages
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id, {
      include: [{
        model: HotelImage,
        as: 'images',
        attributes: ['id', 'imageUrl', 'isPrimary', 'caption', 'sortOrder'],
        required: false
      }]
    });

    if (!hotel || !hotel.isActive) {
      return next(new AppError('Hotel not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: { hotel: formatHotel(hotel) }
    });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);

    if (!hotel) {
      return next(new AppError('Hotel not found', 404));
    }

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
      data: { hotel: formatHotel(hotel) }
    });
  } catch (err) {
    next(err);
  }
}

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
