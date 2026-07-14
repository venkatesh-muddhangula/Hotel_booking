'use strict';
module.exports = (sequelize, DataTypes) => {
  const Hotel = sequelize.define('Hotel', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: DataTypes.TEXT,
    city: {
      type: DataTypes.STRING,
      allowNull: false
    },
    country: DataTypes.STRING,
    address: DataTypes.STRING,
    starRating: {
      type: DataTypes.INTEGER,
      validate: { min: 1, max: 5 }
    },
    pricePerNight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
      validate: { min: 0 }
    },
    amenities: DataTypes.JSON, // SQLite will store as TEXT
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    ownerId: {
      type: DataTypes.INTEGER,
      references: { model: 'Users', key: 'id' },
      onDelete: 'SET NULL'
    }
  }, {
    timestamps: true
  });
  Hotel.associate = function(models) {
    Hotel.belongsTo(models.User, { foreignKey: 'ownerId', as: 'owner' });
    Hotel.hasMany(models.Room, { foreignKey: 'hotelId', as: 'rooms' });
    Hotel.hasMany(models.Booking, { foreignKey: 'hotelId' });
    Hotel.hasMany(models.Review, { foreignKey: 'hotelId' });
    Hotel.hasMany(models.Wishlist, { foreignKey: 'hotelId' });
    Hotel.hasMany(models.HotelImage, { foreignKey: 'hotelId', as: 'images' });
  };
  return Hotel;
};