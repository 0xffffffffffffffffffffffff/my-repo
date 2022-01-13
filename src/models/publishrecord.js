const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const publishrecordDbPath = path.resolve(__dirname, '../../db/sfm-server.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: publishrecordDbPath,
})

// SendRecord send file record struct
// 审批流程：
// MaxClassification 为商密以上，才需要审批，对应的字段为 FileApproval: 0: 无需审批，1 需要审批（需要需要多级审批，可以增大值）0：
// 本部门的领导，审核本部门流出的文件。同一个部门多个领导都可以审批，一个文件文件审核一次就算通过。审批时须有审批意见 Comments ，同时记录审批人 Approver
// Status 1 对应 Detail 待审批
// Status 2 对应 Detail 审批通过
// Status 3 对应 Detail 审批不通过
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

