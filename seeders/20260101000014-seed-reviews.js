'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Reviews', [
      {
        hotelId: 1,
        userId: 2,
        rating: 5,
        comment: 'Absolutely stunning hotel! The service was impeccable and the views were breathtaking.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 1,
        userId: 3,
        rating: 4,
        comment: 'Great location and beautiful rooms. A bit pricey but worth it.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 2,
        userId: 3,
        rating: 5,
        comment: 'Perfect beach vacation. The spa treatments were amazing!',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 3,
        userId: 2,
        rating: 4,
        comment: 'Cozy and peaceful. Great escape from the city. The hiking trails nearby are wonderful.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 4,
        userId: 2,
        rating: 5,
        comment: 'The epitome of luxury. Every detail is taken care of.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        hotelId: 5,
        userId: 2,
        rating: 3,
        comment: 'Good value for money. Basic but clean and comfortable.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Reviews', null, {});
  }
};