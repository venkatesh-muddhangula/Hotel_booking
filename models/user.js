'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: DataTypes.STRING,
    role: {
      type: DataTypes.ENUM('guest', 'admin'),
      allowNull: false,
      defaultValue: 'guest'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  }, {
    timestamps: true
  });
  User.associate = function(models) {
    User.hasMany(models.Hotel, { foreignKey: 'ownerId', as: 'ownedHotels' });
    User.hasMany(models.Booking, { foreignKey: 'userId' });
    User.hasMany(models.Review, { foreignKey: 'userId' });
    User.hasMany(models.Wishlist, { foreignKey: 'userId', as: 'wishlistItems' });
  };
  return User;
};