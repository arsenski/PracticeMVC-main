const { Sequelize, DataTypes } = require('sequelize');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  login: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  profilePhoto: { type: DataTypes.TEXT, allowNull: true },
  photoMimeType: { type: DataTypes.STRING, allowNull: true },
});