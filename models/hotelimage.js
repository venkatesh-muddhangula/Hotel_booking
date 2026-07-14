'use strict';
module.exports = (sequelize, DataTypes) => {
  const HotelImage = sequelize.define('HotelImage', {
    hotelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Hotels', key: 'id' },
      onDelete: 'CASCADE'
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    caption: DataTypes.STRING,
    sortOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    }
  }, {
    timestamps: true
  });
  HotelImage.associate = function(models) {
    HotelImage.belongsTo(models.Hotel, { foreignKey: 'hotelId', as: 'hotel' });
  };
  return HotelImage;
};