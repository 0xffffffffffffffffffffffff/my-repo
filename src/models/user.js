const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('user', {
    uuid: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      unique: true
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
      type: DataTypes.STRING(256),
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
    roles: {
      type: DataTypes.STRING(256),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'user',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        name: "sqlite_autoindex_user_1",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
