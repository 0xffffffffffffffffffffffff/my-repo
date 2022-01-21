const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const { getFileIdByFileName } = require('./file')
const { getUserIdByAccount, getUserDepartmentIdByAccount } = require('./user')
const PublishRecord = require('../models/publishrecord')
const File = require('../models/file')
const Department = require('../models/department')
const { query } = require('koa/lib/request')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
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

const addFilePublishRecord = async function (useraccount, fileList, departmentId) {
    // 密级填充
    let maxcls = 0
    let status = '0'
    let fileapproval = '0'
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

const getWaitPublishFileList = async function (useraccount, index, size,query) {
    const userid = await getUserIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    query['userid']=userid
    query['status']='1'
    const result = await PublishRecord.findAndCountAll({
        where: query, // 查询条件：status为1为待审批
        include: [{ // 链接File与Department
            model: File,
            required: true,
            attributes:['filename']
        }, {
            model: Department,
            required: true,
            attributes:['departname']
        }],
        offset: (index - 1) * size, // 设置分页
        limit: size,
        raw:true
    })
    return result
}
const getPublishFileList = async function (useraccount, index, size,query) {
    const userid = await getUserIdByAccount(useraccount)

    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [ query,{ userid },query, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: true,
            attributes:['filename']
        }, {
            model: Department,
            required: true,
            attributes:['departname']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw:true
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
            attributes:['filename']
        }, {
            model: Department,
            where: {
                departlevel: 1, // 部门为全体部门
            },
            required: true,
            attributes:['departname']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw:true
    })
    return result
}
const getRecePublishFileList = async function (useraccount, index, size,query) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]:[query,{pubdeptid:departmentId},{[Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }]}} ], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录 同时为本部门的消息
        },
        include: [{
            model: File,
            required: true,
            attributes:['filename']
        }, {
            model: Department,
            required: true,
            attributes:['departname']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw:true
    })
    return result
}
const getApprovalPublishFilelist = async function (useraccount, index, size,query) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    const { Op } = Sequelize
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [query,{ status: '1' }, { [Op.not]:{fileapproval: '0' }},{pubdeptid:departmentId}] , // 查询条件：((status==0)and(fileapproval=!0))待审批
        },
        include: [{
            model: File,
            required: true,
            attributes:['filename']
        }, {
            model: Department,
            required: true,
            attributes:['departname']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw:true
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
