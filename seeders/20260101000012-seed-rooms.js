'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Rooms', [
      // Grand Palace Hotel (id: 1)
      { hotelId: 1, roomType: 'single', capacity: 1, pricePerNight: 350.00, quantity: 10, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 1, roomType: 'double', capacity: 2, pricePerNight: 450.00, quantity: 8, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 1, roomType: 'suite', capacity: 4, pricePerNight: 800.00, quantity: 4, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      // Seaside Resort (id: 2)
      { hotelId: 2, roomType: 'double', capacity: 2, pricePerNight: 250.00, quantity: 15, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 2, roomType: 'suite', capacity: 3, pricePerNight: 450.00, quantity: 5, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      // Mountain Lodge (id: 3)
      { hotelId: 3, roomType: 'single', capacity: 1, pricePerNight: 150.00, quantity: 5, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 3, roomType: 'double', capacity: 2, pricePerNight: 200.00, quantity: 5, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      // The Ritz-Carlton (id: 4)
      { hotelId: 4, roomType: 'suite', capacity: 2, pricePerNight: 500.00, quantity: 10, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 4, roomType: 'suite', capacity: 4, pricePerNight: 1200.00, quantity: 3, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      // Budget Inn Express (id: 5)
      { hotelId: 5, roomType: 'single', capacity: 1, pricePerNight: 80.00, quantity: 10, isAvailable: true, createdAt: new Date(), updatedAt: new Date() },
      { hotelId: 5, roomType: 'double', capacity: 2, pricePerNight: 110.00, quantity: 5, isAvailable: true, createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Rooms', null, {});
  }
};