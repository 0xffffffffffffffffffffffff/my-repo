const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const configDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: configDbPath,
})


const Config = sequelize.define('config', {
    pwdlen: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      pwdnum: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      pwdvp: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      validityst: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      usersf: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      defaultcu: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      userrf: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      filemvp: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      usermc: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      filemc: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      sendal: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      publishal: {
        type: DataTypes.INTEGER,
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
  tableName: 'config',
  timestamps: true
})

module.exports = Config
