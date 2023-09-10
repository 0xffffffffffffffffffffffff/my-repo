const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const departmentDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: departmentDbPath,
})

const Department = sequelize.define('dept', {
  fatherid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  departlevel: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  departname: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  departdesc: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  departorder: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  orgid: {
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
  usersendfile: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userviewfile: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userww: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  department: {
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
  tableName: 'dept',
  timestamps: true
});
module.exports = Department
