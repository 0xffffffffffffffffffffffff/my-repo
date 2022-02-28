const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const departmentDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: departmentDbPath,
})

const Department = sequelize.define('dept', {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    fatherid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    departlevel: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    departname: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    departdesc: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    departorder: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    orgid: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    usersendfile: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userviewfile: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    usersww: {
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
    },
    department: {
      type: DataTypes.STRING(256),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'dept',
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

module.exports = Department
