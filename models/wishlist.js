'use strict';
module.exports = (sequelize, DataTypes) => {
  const Wishlist = sequelize.define('Wishlist', {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
      onDelete: 'CASCADE'
    },
    hotelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Hotels', key: 'id' },
      onDelete: 'CASCADE'
    }
  }, {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'hotelId']
      }
    ]
  });
  Wishlist.associate = function(models) {
    Wishlist.belongsTo(models.User, { foreignKey: 'userId' });
    Wishlist.belongsTo(models.Hotel, { foreignKey: 'hotelId' });
  };
  return Wishlist;
};