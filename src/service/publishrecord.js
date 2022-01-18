const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const { getFileIdByFileName } = require('./file')
const { getUserIdByAccount, getUserDepartmentIdByAccount } = require('./user')
const PublishRecord = require('../models/publishrecord')
const File = require('../models/file')
const Department = require('../models/department')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
}

const addFilePublishRecord = async function (useraccount, fileList, departmentId) {
    // 密级填充
    let maxcls = 0
    let status = '0'
    let temp
    for (let i = 0; i < fileList.length; i++) {
        if (fileList[i].classification === '普通商密') {
            temp = 1
        } else if (fileList[i].classification === '核心商密') {
            temp = 2
        } else {
            temp = 0
        }
        if (temp > maxcls) {
            maxcls = temp
        }
    }
    let fileapproval = '0'
    if (maxcls > 0) {
        fileapproval = '1'
        status = '1'
    }

    const userid = await getUserIdByAccount(useraccount)

    for (let i = 0; i < fileList.length; i++) {
        console.log(fileList[i].filename)
        const fileid = await getFileIdByFileName(fileList[i].filename)
        console.log(fileid)
        for (let j = 0; j < departmentId.length; j++) {
            await PublishRecord.create({
                id: random(11, { letters: false }),
                userid,
                fileid,
                pubdeptid: departmentId[j],
                status,
                maxclassification: maxcls,
                fileapproval,
            })
        }
    }
    // 需要改为链上的添加，id通过雪花id生成
    return '添加记录成功'
}

const getWaitPublishFileList = async function (useraccount, index, size) {
    const userid = await getUserIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const result = await PublishRecord.findAndCountAll({
        where: { userid, status: '1' }, // 查询条件：status为1为待审批
        include: [{ // 链接File与Department
            model: File,
            required: true,
        }, {
            model: Department,
            required: true,
        }],
        offset: (index - 1) * size, // 设置分页
        limit: size,
    })
    return result
}
const getPublishFileList = async function (useraccount, index, size) {
    const userid = await getUserIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: true,
        }, {
            model: Department,
            required: true,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}

const getReceAllPublishFileList = async function (useraccount, index, size) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: true,
        }, {
            model: Department,
            where: {
                departlevel: 1, // 部门为全体部门
            },
            required: true,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}
const getRecePublishFileList = async function (useraccount, index, size) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]:[{pubdeptid:departmentId},{[Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }]}} ], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录 同时为本部门的消息
        },
        include: [{
            model: File,
            required: true,
        }, {
            model: Department,
            required: true,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}
const getApprovalPublishFilelist = async function (useraccount, index, size) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [{ status: '1' }, { [Op.not]:{fileapproval: '0' }},{pubdeptid:departmentId}] , // 查询条件：((status==0)and(fileapproval=!0))待审批
        },
        include: [{
            model: File,
            required: true,
        }, {
            model: Department,
            required: true,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}
module.exports = {
    getPublishRecordAll,
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist
}
