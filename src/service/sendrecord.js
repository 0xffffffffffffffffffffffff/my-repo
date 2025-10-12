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
const Sendmap = require('../models/sendmap')

const _getClassification = function (classification) {
    if (classification === '普通商密') {
        return 1
    } if (classification === '核心商密') {
        return 2
    }
    return 0
}

const addFileSendRecord = async function (userid, fileList, receivers, sendRecordKey,approvers,approverskey) {
    var did=await getUserDepartmentIdById(userid)
    var newappovers=[]

    for(let j=0;j<approvers.length;j++){
        newappovers.push(await getUserIdByAccount(approvers[j]));
    }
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
        if(sendRecordKey[i].length==0){ //无需加密的文件没有对应的recordkey
            for (let j = 0; j < receivers.length; j++) {
                let time = await util.getTimeInfo()
                await rpc.insertSendData(1,fileid,userid,time,"","",receivers[j],status,"","","","","",fileapproval,maxcls,time,time,"",did)//rpc调用创建记录，无秘钥信息
            }
        }else{
            for (let j = 0; j < receivers.length; j++) {
                let time = await util.getTimeInfo()


                await rpc.insertSendData(1,fileid,userid,time,"","",receivers[j],status,"","","","","",fileapproval,maxcls,time,time,"",did,sendRecordKey[i][j],"",newappovers,approverskey[i])//rpc调用创建记录
            }
        }
    }
    return "添加发送记录成功"

}

const getWaitSendFileList = async function (userid, index, size, filename) {
    const filewhere={}
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const result = await SendRecord.findAndCountAll({
        where: { userid, status: '1' }, // 查询条件：status为1为待审批
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            where: filewhere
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

const getSendFileList = async function (userid, index, size, filename) {
    // SendRecord和File关系为 一对多
    const filewhere={}
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            // attributes: ['filename', 'size', 'type', 'classification'],
            required: true,
            where: filewhere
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

const getReceAllSendFileList = async function (userid, index, size, filename) {
    const filewhere={}
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            where: filewhere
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

const getReceSendFileList = async function (userid, index, size, filename) {
    const filewhere={}
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    const useraccount= await getUserAccountById(userid)
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.and]:[{[Op.not]: { [Op.or]: [{ status: '1' }, { status: '3' }]} },{receiver:useraccount}], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            where: filewhere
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
    const myid = await getUserIdByAccount(useraccount)
    const filewhere={}
    SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
    //设置外键PublishRecord.userid->User.id
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await SendRecord.findAndCountAll({
        where: {
            [Op.and]: [query, { status: '1' }, { [Op.not]: { fileapproval: '0' } }, { [Op.not]: { userid: myid } }, { senddeptid: departmentId }], // 查询条件：((status==1)and(fileapproval=!0))待审批,过滤自己的请求
        },
        order:[
            ['cat','DESC']
        ],
        include: [
            {
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification', 'filekey'],
                where: filewhere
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
    try{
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
    }catch(error){
        console.error('审批出现错误 ', error);
    }
    return "审批超时"
}

const checkSendDeleteFile = async function (useraccount,publishrecordid) {
    //const { Op } = Sequelize
    publishfileid=publishrecordid
    try{
        const fresult = await SendRecord.findAll({
            where: { fileid:publishfileid, status: '0'} // 查询条件：status为0为已发送
        })
        console.log('fresult',fresult)
        console.log('fresult.length',fresult.length)
        if(fresult.length===0){
            return "文件状态已更新，请刷新页面"
        }
        let time = await util.getTimeInfo()
        publishrecordid=fresult[0].id
        console.log("fresult.id",fresult[0].id)
        await rpc.updateSendData(publishrecordid,-1,-1,"","","","","5","","","",useraccount+",","","","","",time,"",-1)
        
        for(let i=0;i<10;i++){
            if(await SendRecord.findAll({where:{id:publishrecordid,uat:time}}).length!=0){
                return "更新完成"
            }
            sleep.msleep(100)
        }
    }catch(error){
        console.error('更新发送文件状态错误: ', error);
    }
    return "更新超时"
}


const getFileKeyBySendMapID = async function (sendid, userid) {
    const recordres = await Sendmap.findOne({ where: { sendid, userid } })
    return recordres.getDataValue('abstract')
}

module.exports = {
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist,
    checkSendRecord,
    approveSendFile,
    getFileKeyBySendMapID,
    checkSendDeleteFile
}
