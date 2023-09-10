const { Sequelize, DataTypes } = require('sequelize')
const User = require('../models/user')

const path = require('path')

const sendrecordDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: sendrecordDbPath,
})


const SendRecord = sequelize.define('send', {
  fileid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  userid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  senddate: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  validtime: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  enddate: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  receiver: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  detail: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  comments: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approvehis: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approver: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  subapprover: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  fileapproval: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  maxclass: {
    type: DataTypes.TEXT,
    allowNull: true
  },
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
  senddeptid: {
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
  tableName: 'send',
  timestamps: true
});


SendRecord.belongsTo(User, {
    foreignKey: 'userid',
    targetKey: 'id',
    as: 'sendername'
})

SendRecord.belongsTo(User, {
    targetKey: 'useraccount',
    foreignKey: 'receiver',
    as: 'receivername'
})


module.exports = SendRecord
