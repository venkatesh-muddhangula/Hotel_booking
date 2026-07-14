'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Hotels', [
      {
        name: 'Grand Palace Hotel',
        description: 'A luxurious 5-star hotel in the heart of the city with stunning skyline views.',
        city: 'New York',
        country: 'USA',
        address: '123 Broadway Ave, New York, NY 10001',
        starRating: 5,
        pricePerNight: 350.00,
        amenities: JSON.stringify(['pool', 'spa', 'gym', 'restaurant', 'bar', 'parking', 'wifi', 'room_service']),
        isActive: true,
        ownerId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Seaside Resort & Spa',
        description: 'Beachfront resort with world-class spa facilities and ocean-view rooms.',
        city: 'Miami',
        country: 'USA',
        address: '456 Ocean Drive, Miami Beach, FL 33139',
        starRating: 4,
        pricePerNight: 250.00,
        amenities: JSON.stringify(['pool', 'spa', 'beach_access', 'restaurant', 'bar', 'wifi']),
        isActive: true,
        ownerId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Mountain Lodge',
        description: 'Cozy mountain retreat surrounded by pine forests, perfect for skiing and hiking.',
        city: 'Denver',
        country: 'USA',
        address: '789 Pine Trail, Denver, CO 80201',
        starRating: 3,
        pricePerNight: 150.00,
        amenities: JSON.stringify(['restaurant', 'parking', 'wifi', 'fireplace']),
        isActive: true,
        ownerId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'The Ritz-Carlton',
        description: 'Iconic luxury hotel offering impeccable service and premium accommodations.',
        city: 'Los Angeles',
        country: 'USA',
        address: '900 Wilshire Blvd, Los Angeles, CA 90017',
        starRating: 5,
        pricePerNight: 500.00,
        amenities: JSON.stringify(['pool', 'spa', 'gym', 'restaurant', 'bar', 'valet', 'wifi', 'concierge']),
        isActive: true,
        ownerId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Budget Inn Express',
        description: 'Affordable and comfortable stays for budget-conscious travelers.',
        city: 'Chicago',
        country: 'USA',
        address: '321 Michigan Ave, Chicago, IL 60601',
        starRating: 2,
        pricePerNight: 80.00,
        amenities: JSON.stringify(['wifi', 'parking', 'breakfast']),
        isActive: true,
        ownerId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Hotels', null, {});
  }
};