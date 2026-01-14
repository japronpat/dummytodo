const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// Define Todo model (this creates the 'todos' table in PostgreSQL)
const Todo = sequelize.define('Todo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Title cannot be empty',
      },
    },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'todos',
  timestamps: true, // Adds createdAt and updatedAt columns
});

module.exports = Todo;
