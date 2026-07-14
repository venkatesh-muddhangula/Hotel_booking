'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('HotelImages', [
      // Grand Palace Hotel (id: 1)
      { hotelId: 1, imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945', isPrimary: true, caption: 'Grand Palace exterior', sortOrder: 1, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 1, imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd', isPrimary: false, caption: 'Luxury suite', sortOrder: 2, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 1, imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427', isPrimary: false, caption: 'Rooftop pool', sortOrder: 3, createdAt: new Date(), updatedAt: new Date() },
      // Seaside Resort (id: 2)
      { hotelId: 2, imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4', isPrimary: true, caption: 'Beachfront view', sortOrder: 1, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 2, imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461', isPrimary: false, caption: 'Spa center', sortOrder: 2, createdAt: new Date(), updatedAt: new Date() },
      // Mountain Lodge (id: 3)
      { hotelId: 3, imageUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6', isPrimary: true, caption: 'Mountain view cabin', sortOrder: 1, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 3, imageUrl: 'https://images.unsplash.com/photo-1587061949408-02f41f0b7c00', isPrimary: false, caption: 'Cozy interior with fireplace', sortOrder: 2, createdAt: new Date(), updatedAt: new Date() },
      // The Ritz-Carlton (id: 4)
      { hotelId: 4, imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa', isPrimary: true, caption: 'Grand lobby', sortOrder: 1, createdAt: new Date(), updatedAt: new Date() },
      // Budget Inn Express (id: 5)
      { hotelId: 5, imageUrl: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570', isPrimary: true, caption: 'Standard room', sortOrder: 1, createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('HotelImages', null, {});
  }
};