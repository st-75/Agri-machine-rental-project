const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false, // Set to console.log to see SQL queries
    underscored: true, // Convert camelCase to snake_case
    dialectOptions: {
      charset: 'utf8mb4',
    },
  }
);

// Test the connection
sequelize
  .authenticate()
  .then(() => {
    console.log('✓ Database connection established successfully');
  })
  .catch((err) => {
    console.error('✗ Unable to connect to database:', err);
  });

module.exports = sequelize;
