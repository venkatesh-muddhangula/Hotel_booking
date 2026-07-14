'use strict';
module.exports = (sequelize, DataTypes) => {
  const Room = sequelize.define('Room', {
    hotelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Hotels', key: 'id' },
      onDelete: 'CASCADE'
    },
    roomType: {
      type: DataTypes.STRING,
      allowNull: false
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    pricePerNight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
      validate: { min: 0 }
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  }, {
    timestamps: true
  });
  Room.associate = function(models) {
    Room.belongsTo(models.Hotel, { foreignKey: 'hotelId', as: 'hotel' });
    Room.hasMany(models.Booking, { foreignKey: 'roomId' });
  };
  return Room;
};