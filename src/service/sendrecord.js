const SendRecord = require('../models/sendrecord')
const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const { getFileIdByFileName } = require('./file')
const { getUserIdByAccount } = require('./user')
const File = require('../models/file')
const Department = require('../models/department')

const getSendRecordAll = async function () {
    return await SendRecord.findAll()
}

const _getClassification = function (classification) {
    if (classification === '普通商密') {
        return 1
    } else if (classification === '核心商密') {
        return 2
    } else {
        return 0
    } 
}
// `id` int(11) NOT NULL ,
// `fileid` int(11),
// `userid` int(11),
// `senddate` varchar(256),
// `validtime` varchar(256),
// `enddate` int(11),
// `receiver` varchar(256),
// `status` varchar(256),
// `detail` varchar(256),
// `approvehis` varchar(256),
// `comments` varchar(256),
// `approver` varchar(256),
// `subapprover` varchar(256),
// `fileapproval` varchar(256),
// `maxclass` varchar(256),
// `createdAt` datetime DEFAULT NULL,
// `updatedAt` datetime DEFAULT NULL,
// `deletedat` datetime DEFAULT NULL,
const addFileSendRecord = async function (useraccount, fileList, departmentId) {
    let maxcls = 0
    let status = '0'
    let fileapproval = '0'
    // 密级填充
    for (let i = 0; i < fileList.length; i++) {
        let temp = _getClassification(fileList[i].classification)
        if (temp > maxcls) {
            maxcls = temp
            fileapproval = '1'
            status = '1'
        }
    }

    const userid = await getUserIdByAccount(useraccount)

    for (let i = 0; i < fileList.length; i++) {
        console.log(fileList[i].filename)
        const fileid = await getFileIdByFileName(fileList[i].filename)
        console.log(fileid)
        for (let j = 0; j < departmentId.length; j++) {
            await SendRecord.create({
                id: random(11, { letters: false }),
                userid,
                fileid,
                senddepartmentid: departmentId[j],
                status,
                maxclassification: maxcls,
                fileapproval,
            })
        }
    }
    // 需要改为链上的添加，id通过雪花id生成
    return '添加记录成功'
}

const getWaitSendFileList = async function (useraccount, index, size) {
    const userid = await getUserIdByAccount(useraccount)
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
    const result = await SendRecord.findAndCountAll({
        where: { userid, status: '1' }, // 查询条件：status为1为待审批
        include: [{ // 链接File与Department
            model: File,
            required: false,
        }, {
            model: Department,
            required: false,
        }],
        offset: (index - 1) * size, // 设置分页
        limit: size,
    })
    return result
}
const getSendFileList = async function (useraccount, index, size) {
    const userid = await getUserIdByAccount(useraccount)
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: false,
        }, {
            model: Department,
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}

const getReceAllSendFileList = async function (useraccount, index, size) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: false,
        }, {
            model: Department,
            where: {
                departlevel: 1, // 部门为全体部门
            },
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}
const getReceSendFileList = async function (useraccount, index, size) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: false,
        }, {
            model: Department,
            where: {
                [Op.not]: { departlevel: 1 },
                id: departmentId,
            },
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}
module.exports = {
    getSendRecordAll,
}
