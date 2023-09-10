const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const fileDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: fileDbPath,
})

const File = sequelize.define('file', {
  cat: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  uat: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  dat: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  ipfshash: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  filename: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  size: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  type: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  uploaddate: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  classification: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  version: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  sendrecords: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  publishrecords: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  filefrom: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  elements: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  count: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  filekey: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  iv: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  id: {
    autoIncrement: true,
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  }
}, {
  sequelize,
  tableName: 'file',
  timestamps: true
});

module.exports = File
