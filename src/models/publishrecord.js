const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const publishrecordDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: publishrecordDbPath,
})

const Publishrecord = sequelize.define('publishrecord', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
    },
    fileid: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    publishdate: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    publishdepartmentid: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    validityperiod: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    enddate: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    status: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    detail: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    approveresult: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    comments: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    approvehis: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    approver: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    subapprover: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    fileapproval: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    maxclassification: {
        type: DataTypes.STRING(256),
        allowNull: true,
    },
    deletedat: {
        type: DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize,
    tableName: 'publishrecord',
    timestamps: true,
    indexes: [
        {
            name: 'PRIMARY',
            unique: true,
            using: 'BTREE',
            fields: [
                { name: 'id' },
            ],
        },
    ],
})

module.exports = Publishrecord

