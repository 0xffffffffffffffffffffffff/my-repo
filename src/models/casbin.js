const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const casbinDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: casbinDbPath,
})


const Casbin = sequelize.define('casbin_rule', {
  v5: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  p_type: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  v0: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  v1: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  v2: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  v3: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  v4: {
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
  tableName: 'casbin_rule',
  timestamps: true
})

module.exports = Casbin
