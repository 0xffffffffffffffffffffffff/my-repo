const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const { getFilesByUserIDAndHash } = require('./file')
const { getUserIdByAccount, getUserDepartmentIdByAccount } = require('./user')
const PublishRecord = require('../models/publishrecord')
const Publishmap = require('../models/publishmap')
const File = require('../models/file')
const Department = require('../models/department')
const { query } = require('koa/lib/request')
const User = require('../models/user')
const util = require('../util/time')
//const sleep = require('sleep');
const { getDepartmentIdAndFatherDepartmentID } = require('./department')
const rpc = require('../rpc/rpc')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
}

const _getClassification = function (classification) {
    if (classification === '普通商密') {
        return 1
    } if (classification === '核心商密') {
        return 2
    }
    return 0
}

const addFilePublishRecord = async function (useraccount, fileList, departmentId, publishRecordKey) {


    const userid = await getUserIdByAccount(useraccount)
    var confirm =[]
    for (let i = 0; i < fileList.length; i++) {
        //const fileid = await getFileIdByFileName(fileList[i].filename)
        const fileid = await getFilesByUserIDAndHash(userid, fileList[i].filehash)
        // 密级填充
        let maxcls = 0
        let status = '0'
        let fileapproval = '0'
        temp = _getClassification(fileList[i].classification)
        if (temp > maxcls) {
            maxcls = temp
            fileapproval = '1'
            status = '1'
        }



        for (let j = 0; j < departmentId.length; j++) {

            let pubuserid = []
            let filekey = []
            if (fileList[i].classification != '公开') {
                for (let m = 0; m < publishRecordKey.length; m++) {
                    let usertype = publishRecordKey[m].usertype
                    //判断字符串usertype中是否存在领导
                    //如果不存在则为-1，存在该字符串返回的是首次出现的位置
                    let result = usertype.indexOf('领导')
                    //获取当前用户的部门id
                    console.log('useraccount', useraccount)
                    let user = await User.findOne({ where: { useraccount } })
                    console.log('user', user)
                    let deptid = user.getDataValue('departmentid')
                    console.log('当前登录用户的部门id:', deptid)
                    //(if括号里查询publishRecordKey里面有几个自己的领导)
                    //如果publishRecordKey里的departmentid等于当前登录用户的部门id,且数组里的usertype等于领导,且publishRecordKey[k].fileid == fileList[i].fileid
                    if (publishRecordKey[m].departmentid == deptid && result != -1 && publishRecordKey[m].fileid == fileList[i].fileid) {
                        pubuserid.push(publishRecordKey[m].userid)
                        filekey.push(publishRecordKey[m].filekey)
                    }

                }
            }

            for (let k=0; k< publishRecordKey.length; k++){
                if (publishRecordKey[k].departmentid == departmentId[j] && publishRecordKey[k].fileid == fileList[i].fileid){
                    pubuserid.push(publishRecordKey[k].userid) //如果是不需要加密的文件publishRecordKey[k].userid传入[]即可
                    filekey.push(publishRecordKey[k].filekey)   //如果是不需要加密的文件publishRecordKey[k].filekey传入[]即可
                }

            }

            console.log('userid',pubuserid)
            console.log('filekey',filekey)
            let id = Number(random(11, {letters: false}))
            confirm.push(id)
            let time= await util.getTimeInfo()
            console.log(id,fileid,userid,time,departmentId[j],"","",status,"","","","","","",fileapproval,maxcls,time,time,"",pubuserid,filekey)
            await rpc.insertPubData(id,fileid,userid,time,departmentId[j],"","",status,"","","","","","",fileapproval,maxcls,time,time,"",pubuserid,filekey)
            pubuserid = []
            filekey = []
        }
    }
    console.log(Date.now()+"rpc")
    if(await checkPublishRecord(confirm)){
        return "添加发布记录成功"
    }
    return '添加发布记录失败'
}



const getWaitPublishFileList = async function (userid, index, size, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    //查询条件
    const query={}
    const filewhere={}
    const { Op } = Sequelize
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    query['userid'] = userid
    query['status'] = '1'

    //判断文件名是否为空，不为空时进行多条件查询，为空时返回所有等待发布记录

    const result = await PublishRecord.findAndCountAll({
        where: query,
        //subQuery: false,
        include: [{
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification', 'filekey'],
            where: filewhere
        }, {
            model: Department,
            required: true,
            attributes: ['departname']
        }],
        order:[
            ['cat','DESC']
        ],
        offset: (index - 1) * size, // 设置分页
        limit: size,
        raw: true // 不使用嵌套
    })

    return result
}





const getPublishFileList = async function (userid, index, size, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    const { Op } = Sequelize

    //判断文件名是否为空，不为空时进行多条件查询，为空时返回所有等待发布记录
    const filewhere={}
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        order:[
            ['cat','DESC']
        ],
        //subQuery: false,
        include: [{
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification', 'filekey'],
            where: filewhere
        }, {
            model: Department,
            required: true,
            attributes: ['departname']
        }],


        offset: (index - 1) * size, // 设置分页
        limit: size,
        raw: true // 不使用嵌套
    })

    return result


}



const getReceAllPublishFileList = async function (userid, index, size, query, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    const filewhere={}
    if(filename!=null){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]:[{[Op.not]: { [Op.and]: [{ status: '1' } , { fileapproval: '1' }]}}], // , { fileapproval: '1' }]// 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification', 'filekey'],
            'where': filewhere
        }, {
            model: Department,
            where: {
                departlevel: 0, // 部门为全体部门
            },
            required: true,
            attributes: ['departname']
        }, {
            model: User,
            required: true,
            attributes: ['username']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true
    })
    return result

}



const getRecePublishFileList = async function (useraccount, index, size, filename) {

    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    console.log(departmentId)
    let deptandfartherdept = await getDepartmentIdAndFatherDepartmentID(departmentId)
    console.log("输出部门id",deptandfartherdept)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    const filewhere={}
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [{ pubdeptid: { [Op.in]: deptandfartherdept } }, { [Op.not]: { [Op.or]: [{ status: '1' }, { status: '3' }] } }], // 查询条件：除去待审批和审批不通过的记录 同时为本部门的消息
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification', 'filekey'],
            where: filewhere
        }, {
            model: Department,
            required: true,
            attributes: ['departname']
        }, {
            model: User,
            required: true,
            attributes: ['username']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true
    })
    return result

}


const getApprovalPublishFilelist = async function (useraccount, index, size, filename) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    let users_res = await User.findAll({where:{departmentid:departmentId}})
    let users =[]
    for(let i=0;i<users_res.length;i++){
        users.push(users_res[i].getDataValue("id"))
    }
    console.log(departmentId, users)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    const filewhere={}
    if(filename!=undefined){
        filewhere['filename'] = {
            [Op.like]: '%' +filename + '%'
        }
    }
    const result = await PublishRecord.findAndCountAll({
        where: {
            [Op.and]: [{ status: '1' }, { [Op.not]: { fileapproval: '0' } }, {userid: {[Op.in]:users}}], // 查询条件：((status==1)and(fileapproval=!0))待审批
        },
        order:[
            ['cat','DESC']
        ],
        include: [{
            model: File,
            required: true,
            attributes: ['filename', 'size', 'classification', 'filekey'],
            where: filewhere
        }, {
            model: Department,
            required: true,
            attributes: ['departname']
        }, {
            model: User,
            required: true,
            attributes: ['username']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true
    })
    return result

}

const checkPublishRecord = async function (confirm) {

    //console.log(Date.now()+"sql")
    for(let i=0;i<10;i++){
        var flag = 1
        for(let j=0;j<confirm.length;j++){
            if(await PublishRecord.findOne({where:{id:confirm[j]}}).length==0){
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
const approvePublishFile = async function (useraccount,publishrecordid, comments, result) {
    const { Op } = Sequelize
    const fresult = await PublishRecord.findAll({
        where: { id:publishrecordid, status: '1',[Op.not]: { fileapproval: '0'}} // 查询条件：status为1为待审批
    })
    if(fresult.length===0){
        return "审批记录已更新，请刷新页面"
    }
    let time = await util.getTimeInfo()
    if(result==="通过"){
        await rpc.updatePubData(publishrecordid,-1,-1,"","","","","2","审批通过","",comments,"",useraccount+",","","","","",time,"")
    }else{
        await rpc.updatePubData(publishrecordid,-1,-1,"","","","","3","审批不通过","",comments,"",useraccount+",","","","","",time,"")
    }
    for(let i=0;i<10;i++){
        if(await PublishRecord.findAll({where:{id:publishrecordid,uat:time}}).length!=0){
            return "审批完成"
        }
        sleep.msleep(100)
    }
    return "审批超时"
}


const checkPublishDeleteFile = async function (useraccount,publishrecordid) {
    //const { Op } = Sequelize
    try{
        publishfileid=publishrecordid
        const fresult = await PublishRecord.findAll({
            where: { fileid:publishfileid, status: '0'} // 查询条件：status为0为已发送
        })
        if(fresult.length===0){
            return "文件状态已更新，请刷新页面"
        }
        let time = await util.getTimeInfo()
        publishrecordid=fresult[0].id
        console.log("fresult.id",fresult[0].id)
        await rpc.updatePubData(publishrecordid,-1,-1,"","","","","5","","","","",useraccount+",","","","","",time,"")
        
        for(let i=0;i<10;i++){
            if(await PublishRecord.findAll({where:{id:publishrecordid,uat:time}}).length!=0){
                return "更新完成"
            }
            sleep.msleep(100)
        }
    }catch(error){
        console.error('更新发布文件状态错误: ', error);
    }
    return "更新超时"
}


const getFileKeyByMapID = async function (pubid, userid) {
    const recordres = await Publishmap.findOne({ where: { pubid, userid } })
    return recordres.getDataValue('abstract')

}

module.exports = {
    getPublishRecordAll,
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist,
    checkPublishRecord,
    approvePublishFile,
    checkPublishDeleteFile,
    getFileKeyByMapID
}


