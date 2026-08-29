const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Machinery = require('./Machinery');

const Rental = sequelize.define(
  'Rental',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    machineryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'machinery',
        key: 'id',
      },
    },
    renterId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    totalHours: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    totalCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('Active', 'Completed'),
      defaultValue: 'Active',
    },
  },
  {
    timestamps: false,
    underscored: true,
    tableName: 'rentals',
  }
);

// Set up associations
Rental.belongsTo(User, { as: 'renter', foreignKey: 'renterId' });
Rental.belongsTo(Machinery, { foreignKey: 'machineryId' });

module.exports = Rental;
