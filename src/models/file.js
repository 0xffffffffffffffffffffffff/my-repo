const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const fileDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: fileDbPath,
})

const File = sequelize.define('file', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    ipfshash: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    filename: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    size: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    type: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    uploaddate: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    classification: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    version: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    sendrecords: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    publishrecords: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    filefrom: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    elements: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    count: {
      type: DataTypes.INTEGER,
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
    tableName: 'file',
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

module.exports = File
