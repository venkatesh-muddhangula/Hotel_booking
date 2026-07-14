'use strict';
module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define('Review', {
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
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 }
    },
    comment: DataTypes.TEXT
  }, {
    timestamps: true
  });
  Review.associate = function(models) {
    Review.belongsTo(models.Hotel, { foreignKey: 'hotelId' });
    Review.belongsTo(models.User, { foreignKey: 'userId' });
  };
  return Review;
};