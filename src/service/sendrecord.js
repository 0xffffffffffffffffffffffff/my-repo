const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const SendRecord = require('../models/sendrecord')
const { getFilesByUserIDAndHash } = require('./file')
const File = require('../models/file')
const Department = require('../models/department')
const User = require('../models/user')
const util = require('../util/time')
//const sleep = require('sleep');
const { getUserIdByAccount, getUserDepartmentIdByAccount, getUserDepartmentIdById, getUserAccountById } = require('./user')
const rpc = require('../rpc/rpc')
const { updatefile } = require('../rpc/sfm')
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

const addFileSendRecord = async function (userid, fileList, receivers) {
    var did=await getUserDepartmentIdById(userid)
    var confirm=[]//待确认数组
    for (let i = 0; i < fileList.length; i++) {
        const fileid = await getFilesByUserIDAndHash(userid, fileList[i].filehash)
        let maxcls = 0
        let status = '0'
        let fileapproval = '0'
        // 密级填充
        const temp = _getClassification(fileList[i].classification)
        if (temp > maxcls) {
            maxcls = temp
            fileapproval = '1'
            status = '1'
        }
        for (let j = 0; j < receivers.length; j++) {
            let id = Number(random(11, {letters: false}))
            let time = await util.getTimeInfo()
            confirm.push(id)
            await rpc.insertSendData(id,fileid,userid,time,"","",receivers[j],status,"","","","","",fileapproval,maxcls,time,time,"",did)//rpc调用创建记录
        }
    }
    if(await checkSendRecord(confirm)){
        return "添加发送记录成功"
    }
    return "添加发送记录失败"
}

const getWaitSendFileList = async function (userid, index, size) {
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const result = await SendRecord.findAll({
        where: { userid, status: '1' }, // 查询条件：status为1为待审批
        include: [{
            model: File,
            required: false,
        }, {
            model: User,
            as: 'receivername',
            required: true,
            attributes: ['username']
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
        }, {
            model: User,
            as: 'receivername',
            required: true,
            attributes: ['username']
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
        },
        {
            model: User,
            as: 'sendername',
            required: true,
            attributes: ['username']
        }],
        offset: (index - 1) * size,
        limit: size,
    })
    return result
}

const getReceSendFileList = async function (userid, index, size) {
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const useraccount= await getUserAccountById(userid)
    const { Op } = Sequelize
    const result = await SendRecord.findAll({
        where: {
            [Op.and]:[{[Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }},{receiver:useraccount}], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include: [{
            model: File,
            required: true,
        },
        {
            model: User,
            as: 'sendername',
            required: true,
            attributes: ['username']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true // 不使用嵌套
    })
    return result
}

const getApprovalSendFilelist = async function (useraccount, index, size, query, filename) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id  
    //设置外键PublishRecord.userid->User.id
    const { Op } = Sequelize
    if(filename != null){
        const result = await SendRecord.findAll({
            where: {
                [Op.and]: [query, { status: '1' }, { [Op.not]: { fileapproval: '0' } }, { senddeptid: departmentId }], // 查询条件：((status==1)and(fileapproval=!0))待审批
            },
            include: [
                {
                    model: File,
                    required: true,
                    attributes: ['filename', 'size', 'classification'],
                    'where': {
                        //模糊查询
                        filename: { [Sequelize.Op.like]: `%${filename}%` }
                    }
                },
                {
                    model: User,
                    as: 'sendername',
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

    }else{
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

    }


}
const checkSendRecord = async function (confirm) {
    for(let i=0;i<10;i++){
        var flag = 1
        for(let j=0;j<confirm.length;j++){
            if(await SendRecord.findOne({where:{id:confirm[j]}}).length==0){
                flag=0
            }
        }
        if(flag==1){
            return true
        }
        //sleep.msleep(100)
    }
    return false
}
const approveSendFile = async function (useraccount,sendrecordid, comments, result) {
    const { Op } = Sequelize
    const fresult = await SendRecord.findAll({
        where: { id:sendrecordid, status: '1',[Op.not]: { fileapproval: '0'}} // 查询条件：status为1为待审批
    })
    console.log(fresult)
    console.log(fresult.length)
    if(fresult.length===0){
        return "审批记录已更新，请刷新页面"
    }
    let time = await util.getTimeInfo()
    if(result==="通过"){
        await rpc.updateSendData(sendrecordid,-1,-1,"","","","","2","审批通过","",comments,useraccount+",","","","","",time,"",-1)
    }else{
        await rpc.updateSendData(sendrecordid,-1,-1,"","","","","3","审批不通过","",comments,useraccount+",","","","","",time,"",-1)
    }
    for(let i=0;i<10;i++){
        if(await SendRecord.findOne({where:{id:sendrecordid,uat:time}}).length!=0){
            return "审批完成"
        }
        //sleep.msleep(100)
    }
    return "审批超时"
}
module.exports = {
    getSendRecordAll,
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist,
    checkSendRecord,
    approveSendFile
}
