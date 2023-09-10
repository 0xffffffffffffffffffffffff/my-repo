const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const configDbPath = path.resolve(__dirname, '../../db/SFM.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: configDbPath,
})


const Permission = sequelize.define('permission', {
    namexx: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    permission: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    path: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    method: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    createby: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    updateby: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    roles: {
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
    tableName: 'permission',
    timestamps: true
})

module.exports = Permission
