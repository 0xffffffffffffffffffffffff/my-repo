const { Sequelize, DataTypes } = require('sequelize')
const path = require('path');
const Department = require('./department');

const userDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: userDbPath,
})

const User = sequelize.define('user', {
  uuid: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  username: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  useraccount: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userpassword: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  departmentid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  usertype: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userstatus: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userconfidentiality: {
    type: DataTypes.TEXT,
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
    type: DataTypes.TEXT,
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
    type: DataTypes.TEXT,
    allowNull: true
  },
  dat: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  roles: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  salt: {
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
  pubkey: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  backkey: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  valid: {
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
  tableName: 'user',
  timestamps: true
});


User.belongsTo(Department, {
  foreignKey: 'departmentid',
  targetKey: 'id',
  as: 'userdepart'
})

// User.belongsTo(Department, {
//   foreignKey: 'departmentid',
//   //targetKey: 'id',  
//   as: 'fatherdepart'
// })

Department.belongsTo(Department, {
  foreignKey: 'fatherid',
  targetKey: 'id',  
  as: 'fatherdepart'
})

module.exports = User
