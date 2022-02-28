const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const userDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: userDbPath,
})

const User = sequelize.define('user', {
    uuid: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    useraccount: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userpassword: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    departmentid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    usertype: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userstatus: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userconfidentiality: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    publishlevel: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    userorder: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    userip: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    userspace: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    usertotalspace: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    loginfailures: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    uppasstime: {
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
    roles: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    salt: {
      type: DataTypes.STRING(256),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'user',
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

module.exports = User
