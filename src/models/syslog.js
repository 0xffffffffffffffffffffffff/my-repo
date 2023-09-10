const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const syslogDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: syslogDbPath,
})


const SysLog = sequelize.define('welog', {
  useraccount: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  username: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  loginip: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  acttime: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  act: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  result: {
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
  id: {
    autoIncrement: true,
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  }
}, {
  sequelize,
  tableName: 'welog',
  timestamps: true
});




module.exports = SysLog
