const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const SendRecord = require('../models/sendrecord')
const { getFilesByUserIDAndHash } = require('./file')
const File = require('../models/file')
const Department = require('../models/department')
const User = require('../models/user')
const { getUserIdByAccount, getUserDepartmentIdByAccount } = require('./user')

const getSendRecordAll = async function () {
    return await SendRecord.findAll()
}

const _getClassification = function (classification) {
    if (classification === '普通商密') {
        return 1
    } if (classification === '核心商密') {
        return 2
    }
    return 0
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
const addFileSendRecord = async function (userid, fileList, receivers) {
    let maxcls = 0
    let status = '0'
    let fileapproval = '0'
    // 密级填充
    for (let i = 0; i < fileList.length; i++) {
        const temp = _getClassification(fileList[i].classification)
        if (temp > maxcls) {
            maxcls = temp
            fileapproval = '1'
            status = '1'
        }
    }

    for (let i = 0; i < fileList.length; i++) {
        console.log(fileList[i].filename)
        const fileid = await getFilesByUserIDAndHash(userid, fileList[i].filehash)
        console.log(fileid)
        for (let j = 0; j < receivers.length; j++) {
            await SendRecord.create({
                id: random(11, { letters: false }),
                userid,
                fileid,
                receiver: receivers[i],
                status,
                maxclassification: maxcls,
                fileapproval,
            })
        }
    }
    // 需要改为链上的添加，id通过雪花id生成
    return '添加记录成功'
}

const getWaitSendFileList = async function (userid, index, size) {
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const result = await SendRecord.findAll({
        where: { userid, status: '1' }, // 查询条件：status为1为待审批
        include: [{
            model: File,
            required: false,
        }],
        offset: (index - 1) * size, // 设置分页
        limit: size,
        raw: true // 不使用嵌套
    })
    return result
}

const getSendFileList = async function (userid, index, size) {
    // SendRecord和File关系为 一对多
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const { Op } = Sequelize
    const result = await SendRecord.findAll({
        where: {
            [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            // attributes: ['filename', 'size', 'type', 'classification'],
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true // 不使用嵌套
    })
    return result
}

const getReceAllSendFileList = async function (userid, index, size) {
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const { Op } = Sequelize
    const result = await SendRecord.findAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}

const getReceSendFileList = async function (userid, index, size) {
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const { Op } = Sequelize
    const result = await SendRecord.findAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: false,
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}

const getApprovalSendFilelist = async function (useraccount, index, size, query, filename) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)

    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id    
    //设置外键PublishRecord.userid->User.id
    //SendRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' }) 
    //SendRecord.hasMany(User, { foreignKey: 'useraccount', sourceKey: 'receiver' })
    //User.hasMany(SendRecord, { foreignKey: 'receiver', sourceKey: 'useraccount' })
    // SendRecord.hasMany(User, {
    //     foreignKey: 'id',
    //     sourceKey: 'userid',
    //     //as: 'sendername'
    //     as: { 
    //         singular: 'sendername', 
    //         plural: 'sendernames'
    //     },
    // })

    SendRecord.belongsTo(User, {
        foreignKey: 'userid',
        targetKey: 'id',
        as: 'sendername'
        // as: { 
        //     singular: 'sendername', 
        //     plural: 'sendernames'
        // },
    })

    SendRecord.hasMany(User, {
        foreignKey: 'useraccount',
        sourceKey: 'receiver',
        as: 'receivername'
        // as: { 
        //     singular: 'receiver', 
        //     plural: 'receivers'
        // },
    })
  

    // SendRecord.belongsTo(User, {
    //     foreignKey: 'receiver',
    //     targetKey: 'useraccount',
    //     //as: 'receivername'
    //     as: { 
    //         singular: 'receivername', 
    //         plural: 'receivernames'
    //     },
    // })

    const { Op } = Sequelize

    const result = await SendRecord.findAll({
        where: {
            [Op.and]: [query, { status: '1' }, { [Op.not]: { fileapproval: '0' } }, { senddeptid: departmentId }], // 查询条件：((status==1)and(fileapproval=!0))待审批
        },
        include: [
            {
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification']
        }, 
        {
            model: User,
            as: 'sendername',
            //as:   singular,  
            required: true,
            attributes: ['username']
        }
        , {
            model: User,
            as: 'receivername',
            required: true,
            attributes: ['username']
        }
    ],
        offset: (index - 1) * size,
        limit: size,
        raw: true
    })
    return result

    //}

}
module.exports = {
    getSendRecordAll,
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist
}
