require('dotenv').config();

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: './data/development.db',
    logging: false,
  },
  test: {
    dialect: 'sqlite',
    storage: './data/test.db',
    logging: false,
  },
  staging: {
    dialect: 'sqlite',
    storage: './data/staging.db',
    logging: false,
  },
  production: {
    dialect: 'sqlite',
    storage: './data/production.db',
    logging: false,
  }
};