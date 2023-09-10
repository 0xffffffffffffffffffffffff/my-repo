const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const SendmapDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: SendmapDbPath,
})


const Sendmap = sequelize.define('sendmap', {
    sendid: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    abstract: {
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
  tableName: 'sendmap',
  timestamps: true
})

module.exports = Sendmap
