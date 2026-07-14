'use strict';
module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define('Booking', {
    hotelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Hotels', key: 'id' },
      onDelete: 'CASCADE'
    },
    userId: {
      type: DataTypes.INTEGER,
      references: { model: 'Users', key: 'id' },
      onDelete: 'SET NULL'
    },
    roomId: {
      type: DataTypes.INTEGER,
      references: { model: 'Rooms', key: 'id' },
      onDelete: 'SET NULL'
    },
    checkIn: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    checkOut: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    guests: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    totalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'cancelled', 'completed'),
      allowNull: false,
      defaultValue: 'pending'
    },
    guestName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    guestEmail: DataTypes.STRING
  }, {
    timestamps: true
  });
  Booking.associate = function(models) {
    Booking.belongsTo(models.Hotel, { foreignKey: 'hotelId' });
    Booking.belongsTo(models.User, { foreignKey: 'userId' });
    Booking.belongsTo(models.Room, { foreignKey: 'roomId' });
  };
  return Booking;
};