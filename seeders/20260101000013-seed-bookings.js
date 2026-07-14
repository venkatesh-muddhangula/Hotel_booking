'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Bookings', [
      {
        hotelId: 1,
        userId: 2,
        roomId: 1,
        checkIn: '2026-07-20',
        checkOut: '2026-07-25',
        guests: 1,
        totalPrice: 1750.00,
        status: 'confirmed',
        guestName: 'John Doe',
        guestEmail: 'john.doe@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 2,
        userId: 3,
        roomId: 4,
        checkIn: '2026-08-01',
        checkOut: '2026-08-05',
        guests: 2,
        totalPrice: 1000.00,
        status: 'confirmed',
        guestName: 'Jane Smith',
        guestEmail: 'jane.smith@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 3,
        userId: null,
        roomId: 6,
        checkIn: '2026-09-10',
        checkOut: '2026-09-12',
        guests: 1,
        totalPrice: 300.00,
        status: 'pending',
        guestName: 'Alice Brown',
        guestEmail: 'alice.brown@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 5,
        userId: 2,
        roomId: 10,
        checkIn: '2026-10-15',
        checkOut: '2026-10-18',
        guests: 1,
        totalPrice: 240.00,
        status: 'completed',
        guestName: 'John Doe',
        guestEmail: 'john.doe@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Bookings', null, {});
  }
};