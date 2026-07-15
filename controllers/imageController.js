const path = require('path');
const fs = require('fs');
const { Hotel, HotelImage } = require('../models');
const AppError = require('../utils/AppError');
const { UPLOAD_DIR } = require('../middleware/upload');

async function uploadImages(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (!hotel || !hotel.isActive) {
      if (req.files) {
        req.files.forEach(f => fs.unlinkSync(f.path));
      }
      return next(new AppError('Hotel not found', 404));
    }

    if (!req.files || req.files.length === 0) {
      return next(new AppError('No images provided', 400));
    }

    const existingCount = await HotelImage.count({ where: { hotelId: hotel.id } });
    if (existingCount + req.files.length > 10) {
      req.files.forEach(f => fs.unlinkSync(f.path));
      return next(new AppError(`A hotel can have at most 10 images. Currently has ${existingCount}.`, 400));
    }

    const isPrimaryNeeded = existingCount === 0;

    const images = await Promise.all(
      req.files.map((file, index) =>
        HotelImage.create({
          hotelId: hotel.id,
          imageUrl: `/uploads/hotels/${file.filename}`,
          isPrimary: isPrimaryNeeded && index === 0,
          sortOrder: existingCount + index
        })
      )
    );

    res.status(201).json({
      status: 'success',
      data: {
        images: images.map(img => ({
          id: img.id,
          imageUrl: img.imageUrl,
          isPrimary: img.isPrimary,
          caption: img.caption,
          sortOrder: img.sortOrder
        }))
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getImages(req, res, next) {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (!hotel || !hotel.isActive) {
      return next(new AppError('Hotel not found', 404));
    }

    const images = await HotelImage.findAll({
      where: { hotelId: hotel.id },
      order: [['sortOrder', 'ASC']],
      attributes: ['id', 'imageUrl', 'isPrimary', 'caption', 'sortOrder']
    });

    res.status(200).json({
      status: 'success',
      data: { images }
    });
  } catch (err) {
    next(err);
  }
}

async function deleteImage(req, res, next) {
  try {
    const image = await HotelImage.findByPk(req.params.imageId);
    if (!image) {
      return next(new AppError('Image not found', 404));
    }

    const filePath = path.join(UPLOAD_DIR, path.basename(image.imageUrl));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    const wasPrimary = image.isPrimary;
    const hotelId = image.hotelId;
    await image.destroy();

    if (wasPrimary) {
      const nextImage = await HotelImage.findOne({
        where: { hotelId },
        order: [['sortOrder', 'ASC']]
      });
      if (nextImage) {
        await nextImage.update({ isPrimary: true });
      }
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function setPrimary(req, res, next) {
  try {
    const image = await HotelImage.findByPk(req.params.imageId);
    if (!image) {
      return next(new AppError('Image not found', 404));
    }

    await HotelImage.update(
      { isPrimary: false },
      { where: { hotelId: image.hotelId } }
    );
    await image.update({ isPrimary: true });

    res.status(200).json({
      status: 'success',
      data: {
        image: {
          id: image.id,
          imageUrl: image.imageUrl,
          isPrimary: image.isPrimary,
          caption: image.caption,
          sortOrder: image.sortOrder
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadImages, getImages, deleteImage, setPrimary };
