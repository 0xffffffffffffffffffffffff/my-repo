const { Sequelize, DataTypes } = require('sequelize')
const User = require('../models/user')

const path = require('path')

const sendrecordDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: sendrecordDbPath,
})


const SendRecord = sequelize.define('send', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    fileid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    userid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    senddeptid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    senddate: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    validtime: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    enddate: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    receiver: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    status: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    detail: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    approvehis: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    comments: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    approver: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    subapprover: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    fileapproval: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    maxclass: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    createdat: {
      type: DataTypes.DATE,
      allowNull: true
    },
    updatedat: {
      type: DataTypes.DATE,
      allowNull: true
    },
    deletedat: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'send',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
    ]
  })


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
