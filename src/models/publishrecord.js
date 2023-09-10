const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const publishrecordDbPath = path.resolve(__dirname, '../../db/SFM.db')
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
const Publishrecord = sequelize.define('pub', {
  fileid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  userid: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  publishdate: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  pubdeptid: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  validtime: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  enddate: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  detail: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approveresult: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  comments: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approvehis: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approver: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  subapprover: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  fileapproval: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  maxclass: {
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
  tableName: 'pub',
  timestamps: true
});

module.exports = Publishrecord
