'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const hash = (pw) => bcrypt.hashSync(pw, 10);

    await queryInterface.bulkInsert('Users', [
      {
        id: 1,
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@hotelbooking.com',
        passwordHash: hash('admin123'),
        phone: '+1-555-0100',
        role: 'admin',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        passwordHash: hash('password123'),
        phone: '+1-555-0101',
        role: 'guest',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        passwordHash: hash('password123'),
        phone: '+1-555-0102',
        role: 'guest',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Users', null, {});
    // Reset auto-increment counter so next seed uses the same IDs
    await queryInterface.sequelize.query("DELETE FROM sqlite_sequence WHERE name='Users';");
  }
};