const url = require('url')
const fs = require('fs')
const log4js = require("log4js");
const logger = log4js.getLogger("cheese");
const { resolve } = require('path')
const jwt = require('../middleware/jwt')
const { getYamlConfig } = require('../util/config')
const { insertSysLog } = require('../service/syslog')
const { getFilesKeyByUserIDAndHash, insertEncryptedFileByUserID, judgeFileEncryptedOrNot, getFilesByUserIDAndHash } = require('../service/file')
const path = require('path')
const moment = require('moment')
const { Sequelize } = require('sequelize')
const bcrypt = require('bcryptjs')
const {
    getFileIdByFileName,
    getFilesPageByFileName,
    getFileSizeByFileid,
    deleteFile,
    ShallowdeleteFile,
    getFilekeyByFileid
} = require('../service/file')
const {
    getUserByAccount,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    judgeWhetherUserisLeader,
    getUserByCondition,
    updateUserIP,
    updateUserStatus,
    updateUserLoginFailure,
    getUserByID,
    updateKey,
    getUserPubkeyById,
    getPublicKeyByUserAccount,
    checkUserSpace,
    reduceUserSpace,
    recoverUserSpace,
    getUserKeyByDepartmentID,
    updateUserPassword,
    judgeAdmin,
    getLeaderInfo
} = require('../service/user')

const {
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist,
    approvePublishFile,
    checkPublishDeleteFile,
    getFileKeyByMapID,
} = require('../service/publishrecord')

const {
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist,
    approveSendFile,
    getFileKeyBySendMapID,
    checkSendDeleteFile,
} = require('../service/sendrecord')

const {
    getDepartAll, getDepartmentIdByDepartmentName, getDepartmentInfo, getDepartmentNameByDepartmentId
} = require('../service/department')

const {
    insertFileByUserID,
    getFileAll,
    getFileByFileID,
    downIpfs,
    getFilesPageByUserID,
    getFilesInfoByConditionPage,
    getFileByFileNameAndUserID,
} = require('../service/file')


const {
    getAllGlobalConfig
} = require('../service/globalconfig')

const {
    fileExist
} = require('../util/path')

const{
    stringToBuffer
} = require('../util/stringtobuffer')


const {
    getIPAdress
} = require('../util/ip');
const User = require('../models/user');

// user functions

const userLogin = async function (ctx) {
    //获取前端参数
    const { useraccount, userpassword } = ctx.request.body
    if (useraccount == null || userpassword == null) {
        ctx.body = {
            message: '未获取到前端参数',
            statusCode: 400,
        }
        return
    }

    //查询用户
    const u = await getUserByAccount(useraccount)
    if (u == null) {
        ctx.body = {
            message: '用户账号不存在',
            statusCode: 400,
        }
        return
    }

    const myHost = ctx.state.userIP
    console.log('用户登录IP',myHost)

    //如果用户的账号是三员之一，会有ip限制，需要验证
    if (u.useraccount == 'sysadmin' || u.useraccount == 'secadmin' || u.useraccount == 'auditor') {
        if (u.userip != '' && u.userip != null && u.userip != myHost) {
            ctx.body = {
                message: '用户ip不符合,无法登录',
                statusCode: 400,
            }
            return
        }

    }

    //全局配置验证
    //获取全局配置(只有一条数据，所以id是1)
    const global_config = await getAllGlobalConfig()
    // console.log('u.loginfailures', u.loginfailures)
    // console.log('global_config[0].pwdnum', global_config[0].pwdnum)
    if (u.loginfailures > global_config[0].pwdnum) {
        let userstatus = '异常'
        //更新用户状态
        const result = await updateUserStatus(u.useraccount, userstatus)
        if (result != true) {
            ctx.body = {
                message: '更新用户状态为异常失败',
                statusCode: 400,
            }
            return
        }
        ctx.body = {
            message: '登录失败次数超限，账户锁定，请联系安全保密管理员！',
            statusCode: 400,
        }
        return
    }



    //登录验证
    if (!bcrypt.compareSync(userpassword, u.userpassword)) {
        //三员的失败次数不记录
        if (u.useraccount != 'sysadmin' && u.useraccount != 'secadmin' && u.useraccount != 'auditor') {

            let loginfailures = u.loginfailures
            loginfailures++
            //更新用户登录失败次数
            const result = await updateUserLoginFailure(u.useraccount, loginfailures)
            if (result != true) {
                ctx.body = {
                    message: '更新用户登录失败次数失败',
                    statusCode: 400,
                }
                return
            }
                      
        }
        ctx.body = {
            message: '用户名或密码错误',
            statusCode: 400,
        }
        return
    }

    //检查用户是否被锁定
    if (u.userstatus == '异常') {
        ctx.body = {
            message: '用户账号异常,已被锁定',
            statusCode: 400,
        }
        return
    }

    //更新用户状态为在线
    let userstatus = '在线'
    const result = await updateUserStatus(u.useraccount, userstatus)
    if (result != true) {
        ctx.body = {
            message: '更新用户状态为在线失败',
            statusCode: 400,
        }
        return
    }

    //生成Token
    const userid = u.id
    const token = jwt.setToken(userid, useraccount)
    if (token == null) {
        ctx.body = {
            message: '生成Token失败',
            statusCode: 400,
        }
        return
    }

    //更新登录ip //三员不用更新
    if (u.useraccount != 'sysadmin' && u.useraccount != 'secadmin' && u.useraccount != 'auditor') {
        const result = await updateUserIP(u.useraccount, myHost)
        if (result != true) {
            ctx.body = {
                message: '更新用户IP失败',
                statusCode: 400,
            }
            return
        }

    }

    

    const config = getYamlConfig()

    if (config.log.needLog && config.log.userLogin) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'userLogin', 'user login success', 'success')
    }

    var needkey
    if (u.pubkey == ''||u.pubkey == null){
        needkey = true
    }

    ctx.body = {
        data: {
            token,
            useraccount,
            roles: u.roles,
            needkey
        },
        statusCode: 200,
    }

}


const userLogOut = async function (ctx) {
    //获取前端参数
    // const { useraccount } = ctx.params
    const { useraccount } = ctx.state

    if (useraccount == null) {
        ctx.body = {
            message: '未获取到前端参数',
            statusCode: 400,
        }
        return
    }

    //更新用户状态为离线
    let userstatus = '离线'
    const result = await updateUserStatus(useraccount, userstatus)
    console.log('aaaaaa', result)
    if (result != true) {
        ctx.body = {
            message: '更新用户状态为离线失败',
            statusCode: 400,
        }
        return
    }

    const config = getYamlConfig()

    if (config.log.needLog && config.log.userLogout) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'userLogOut', 'user logout success', 'success')
    }

    ctx.body = {
        data: '登出成功',
        statusCode: 200,
    }

}

// 更新用户密码
const updatePassword = async function (ctx) {

   
    const {
        useraccount, userpassword, new_password, mnemonicword
    } = ctx.request.body

     
    const result = await updateUserPassword(useraccount, userpassword, new_password, mnemonicword)
    if (result == true){
        ctx.body = {
            data: "更新用户密码成功",
            statusCode: 200,
        }
    }else{
        ctx.body = {
            message: result,
            statusCode: 403,
        }
    }

    


    
}

const userInfo = async function (ctx) {
    const { useraccount } = ctx.state
    const { userid } = ctx.state
    const info = await getUserInfo(useraccount)
    ctx.body = info
}

// getCurrentUser 获取当前登录的用户信息
const getCurrentUser = async function (ctx) {
    const { useraccount } = ctx.state
    const { userid } = ctx.state
    const res = await getUserInfo({ useraccount })
    ctx.body = {
        data: res.dataValues,
        statusCode: 200,
    }
}

const getUsersByConditionPage = async function (ctx) {
    const { index, size } = ctx.params
    const { departname, username, usertype } = ctx.request.body
    //console.log(username, usertype)

    const { Op } = Sequelize

    let query = []

    if (username != null) {
        query.push({
            username: { [Op.like]: `%${username}%` }
        })
    }
    if (usertype != null) {
        query.push({
            usertype: { [Op.like]: `%${usertype}%` }
        })
    }
    //console.log('getUserInfoByCondition', index, size, query, username)
    const info = await getUserInfoByCondition(index, size, query, departname)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

// myspace functions
const uploadMySpace = async function (ctx) {
    const { useraccount, userid } = ctx.state
    //获取文件
    const files = ctx.request.files.files
    //获取文件字段组成的列表(filename,classification,hash，size, filekey)
    const filelist_string = ctx.request.body.filelist
    //将string字段的文件列表转为json
    let filelist_json = JSON.parse(filelist_string)
    //length为上传的文件个数
    let length = filelist_json.filelist.length
    let totalSize = 0
    // 判断用户空间大小是否超过限制
    for (let i = 0; i < length; i++) {
        const file = filelist_json.filelist[i]
        totalSize += file.size
    }
    const checked = await checkUserSpace(useraccount, totalSize)
    if (checked === false) {
        ctx.body = {
            message: '用户空间不足',
            statusCode: 400,
        }
        return
    }

    // 减少用户空间
    await reduceUserSpace(useraccount, totalSize)

    //文件信息入库
    for (let i = 0; i < length; i++) {
        f = filelist_json.filelist[i]
        console.log('上传的文件名',f.filename)
        if(f.key!=""){
            await insertEncryptedFileByUserID(userid, f.filename, f.classification, f.hash, f.size, f.key, 'true')
        }else{
            await insertFileByUserID(userid, f.filename, f.classification, f.hash, f.size)
        }    
    }

    const config = getYamlConfig()
    //根据配置文件，判断是否备份文件到本地
    if (config.needBackUp === true) {
        //备份到本地的路径名称
        let dir = moment(Date.now()).format('YYYYMMDD')
        //判断文件夹是否存在，若不存在则创建
        fileExist(dir)
        //备份文件到本地
        //因为ctx.request.files在单个文件时无法遍历，故通过文件列表的长度进行判断
        //若长度为1，则为单文件上传；长度大于1，为多文件上传
        if (length == 1) {
            //利用流来读取文件。如果读取小文件，我们可以使用fs.readFileSync读取，fs读取文件的时候，是将文件一次性读取到本地内存。
            //而如果读取一个大文件，一次性读取会占用大量内存，效率很低，这个时候需要用流来读取。
            //创建可读流
            const reader = fs.createReadStream(files.path)

            // 获取上传文件扩展名
            let filePath = path.join(dir) + `/${files.name}`
            // 创建可写流
            const upStream = fs.createWriteStream(filePath)
            // 可读流通过管道写入可写流
            reader.pipe(upStream)
        } else {
            for (const file of files) {
                const reader = fs.createReadStream(file.path)
                let filePath = path.join(dir) + `/${file.name}`
                const upStream = fs.createWriteStream(filePath)
                reader.pipe(upStream)
            }

        }

    }

    if (config.log.needLog && config.log.userUpload) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'userUpload', 'user upload success', 'success')
    }

    ctx.body = {
        data: '文件上传成功!',
        statusCode: 200,
    }
}

const fileList = async function (ctx) {
    // const userid = 101 // 使用zhangsan101测试
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let files = []
    // 按文件名条件查询
    if (filename != null) {
        files = await getFileByFileNameAndUserID(userid, filename,index ,size)
    } else {
        files = await getFilesPageByUserID(userid, index, size)
    }
    console.log('文件列表对象',files)
    ctx.body = {
        data: files,
        statusCode: 200,
    }
}

const ShallodeleteMySpaceFile = async function (ctx) {
    try{
        const { useraccount, userid } = ctx.state
        const { fileid } = ctx.request.query
        let fileSize = await getFileSizeByFileid(fileid)
        let user = await getUserByID(userid)
        console.log("fileSize",fileSize)
        console.log("user.userspace",user.userspace)
        const u = await ShallowdeleteFile(fileid, userid, user.userspace, fileSize)
        console.log('u',u)
        if(u=="文件已被浅删除"){
            ctx.body = {
                data: '文件已被浅删除',
                statusCode: 200,
            }
        }
        else if(u=='浅删除成功'){
            ctx.body = {
                data: '浅删除成功',
                statusCode: 200,
            }
        }
        console.log('ctx.body',ctx.body)
    }catch(error){
        console.error('浅删除错误: ', error);
    }
}

const deleteMySpaceFile = async function (ctx) {
    try{
    const { useraccount, userid } = ctx.state
    const { fileid } = ctx.request.query
    let fileSize = await getFileSizeByFileid(fileid)
    let user = await getUserByID(userid)
    await deleteFile(fileid, userid, user.userspace, fileSize)
    //await recoverUserSpace(useraccount, fileSize)
    ctx.body = {
        data: '深度删除成功',
        statusCode: 200,
    }
    }catch(error){
        console.error('深度删除错误: ', error);
    }
}


// send functions
const sendRecordAll = async function (ctx) {
    ctx.body = await getSendRecordAll()
}

const fileSend = async function (ctx) {
    const { useraccount, userid } = ctx.state
    const { filelist, receiver, sendRecordKey ,approvers,approverskey} = ctx.request.body //新加的approvers为本部门领导，若无需审批则为空（要过滤发送文件的接受者），approvers和approverskey都是二维数组
    console.log("发送记录密钥表",sendRecordKey)
    const config = getYamlConfig()

    const res = await addFileSendRecord(userid, filelist, receiver, sendRecordKey,approvers,approverskey)
    if (res == "添加发送记录失败") {
        if (config.log.needLog && config.log.userSend) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'userSend', 'user send fail', 'fail')
        }
        ctx.body = {
            message: "文件发送失败",
            statusCode: 403
        }
    } else {
        if (config.log.needLog && config.log.userSend) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'userSend', 'user send success', 'success')
        }
        ctx.body = {
            data: "文件发送成功",
            statusCode: 200,
        }
    }




}

const waitSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    const info = await getWaitSendFileList(userid, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

const sendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    const info = await getSendFileList(userid, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

const receAllSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    const info = await getReceAllSendFileList(userid, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

const receSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    const info = await getReceSendFileList(userid, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}

// publish functions
const filePublish = async function (ctx) {
    const { useraccount } = ctx.state
    const { departmentid, filelist, publishRecordKey} = ctx.request.body// 绑定参数
    console.log('publishrecordkey',publishRecordKey)
    const config = getYamlConfig()
    // 判断发布权限
    for (let i = 0; i < departmentid.length; i++) {
        const temp = await getPublishPermission(useraccount, departmentid[i])
        let depname = await getDepartmentNameByDepartmentId(departmentid[i])
        let description = 'get department publishpermission:' + depname //日志具体描述
        if (temp === 0) {
            if (config.log.needLog && config.log.userPublish) {
                insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission', description, 'fail')
            }
            ctx.body = {
                message: '权限错误',
                statusCode: 403
            }
            return
        }
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission', description, 'success')
        }
    }
    console.log('权限检查通过')


    //插入记录
    const res = await addFilePublishRecord(useraccount, filelist, departmentid,publishRecordKey)

    //日志信息
    let description2 = ''
    for (let i = 0; i < filelist.length; i++) {
        description2 = description2 + filelist[i].filename + ' '
    }
    description = "file:" + description2 + " department:" + departmentid //日志描述
    if (res == "添加发布记录失败") {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'filePublish', description, 'fail')
        }
        ctx.body = {
            message: "文件发布失败",
            statusCode: 403
        }
    } else {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'filePublish', description, 'success')
        }
        ctx.body = {
            data: "文件发布成功",
            statusCode: 200,
        }
    }
}

const checkPublishPermission = async function (ctx) {
    const { useraccount } = ctx.state
    //获取get请求的query参数
    const { departmentid } = ctx.request.query

    const result = await getPublishPermission(useraccount, departmentid)
    const isadmin = await judgeAdmin(useraccount)
    const config = getYamlConfig()

    let depname = await getDepartmentNameByDepartmentId(departmentid)
    let description = 'get department publishpermission:' + depname //日志具体描述
    if (result === 0 || !isadmin) {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission', description, 'fail')
        }
        ctx.message = {
            message: '无该部门发布权限',
            statusCode: 403
        }
    } else {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission', description, 'success')
        }
        ctx.body = {
            data: '成功获取该部门发布权限',
            statusCode: 200,
        }
    }
}



const waitPublishFileList = async function (ctx) {
    const { userid, useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    // if (filename != null) {
    //     let fileid = await getFileIdByFileName(filename)
    //     console.log(fileid)
    //     query['fileid'] = fileid
    // }

    const info = await getWaitPublishFileList(userid, index, size, filename)
    //日志
    //if (config.log.needLog && config.log.userPublish) {
    //    insertSysLog(useraccount, "", ctx.state.userIP, 'getWaitPublishFileList','getWaitPublishFileList', 'success')
    //}
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}



const publishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body

    const info = await getPublishFileList(userid, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}



// 我的空间下载文件
const mySpaceDownFile = async function (ctx) {
    //const { useraccount } = ctx.state
    console.log("11111111111")
    //获取url参数
    const params = url.parse(ctx.request.url, true).query

    try{
        console.log("22222222222")
        // 通过文件id得到文件信息
        const record = await getFileByFileID(params.fileid)
        console.log("3333333333")
        const ipfshash = record.getDataValue('ipfshash');
        //console.log(record.getDataValue('ipfshash'))
        console.log("ipfshash",ipfshash)
        // 将 ipfshash 转换为 Buffer 对象
        const buffer = Buffer.from(JSON.stringify({ ipfshash }), 'utf-8');

        console.log("buffer",buffer)

        ctx.type = 'application/octet-stream';
        ctx.body = buffer;
        ctx.status = 200;

        console.log("555555555555")

    } catch (err) {
        console.error('Error fetching file record:', err);
        // 如果发生错误，返回错误信息
        ctx.status = 500;
        ctx.body = { error: 'Internal Server Error' };

    }
    



    // //连接ipfs进行下载
    //let file = await downIpfs(record.ipfshash, record.filename)
    

    // //读取配置文件，获取needBackUp字段
    // const config = getYamlConfig()
    // //根据配置文件，判断是否备份文件到本地
    // if (config.needBackUp === true) {
    //     //备份到本地的路径名称
    //     let dir = moment(Date.now()).format('YYYYMMDD')
    //     //判断文件夹是否存在，若不存在则创建
    //     fileExist(dir)
    //     //备份文件到本地
    //     dist = path.join(dir, '/', record.filename)
    //     console.log("路径", dist)
    //     //fs.writeFileSync(record.filename, file)
    //     fs.writeFileSync(dist, file)

    // }
    // console.log("66666666666666666666")
    // if (config.log.needLog && config.log.userDownload) {
    //     insertSysLog(useraccount, "", ctx.state.userIP, 'userDownload', 'user download success', 'success')
    // }


    //ctx.body = file

    //encodeURIComponent将文件名中的中文进行转码
    // ctx.set({
    //     'Content-Type': 'application/octet-stream',
    //     'Content-Disposition': 'attachment; filename=' + encodeURIComponent(record.filename),
    //     'Content-Length': record.size
    // });

}

//发送aes密钥给前端
const getKey = async function (ctx) {

    //获取url参数
    const params = url.parse(ctx.request.url, true).query

    // 通过文件id得到文件信息
    const record = await getFileByFileID(params.fileid)
    console.log(record.getDataValue('ipfshash'))
    

    console.log('加密后key',record.filekey) 
    
    let key = record.filekey

    ctx.body = {
        data: {
            key
        },
        statusCode: 200
    }

}





const receAllPublishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}

    const info = await getReceAllPublishFileList(userid, index, size, query, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}



const recePublishFileList = async function (ctx) {
    //const { userid } = ctx.state
    const { useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body

    const info = await getRecePublishFileList(useraccount, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}

const approvalSendFilelist = async function (ctx) {
    const { userid } = ctx.state
    const { useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}
    const config = getYamlConfig()

    let res = await judgeWhetherUserisLeader(useraccount)
    if (res === 0) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'fail')
        }
        ctx.body = {
            message: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403
        }
        return
    }
    if (config.log.needLog && config.log.userPermission) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'success')
    }

    const info = await getApprovalSendFilelist(useraccount, index, size, query, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

const approvalPublishFilelist = async function (ctx) {
    const { userid } = ctx.state
    const { useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}
    const config = getYamlConfig()

    let res = await judgeWhetherUserisLeader(useraccount)
    if (res === 0) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'fail')
        }
        ctx.body = {
            message: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403
        }
        return
    }
    if (config.log.needLog && config.log.userPermission) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'success')
    }

    const info = await getApprovalPublishFilelist(useraccount, index, size, filename)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

const getAllDepartment = async function (ctx) {
    let res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    console.log(struct)
    let output = {}
    //找到一级部门
    for (let i = 0; i < len; i++) {
        if (struct[i].fatherid === -1 && struct[i].departlevel === 1) {
            output = struct[i]
            break
        }
    }
    //找到二级部门
    var arr = []
    for (let i = 0; i < len; i++) {
        //console.log('output:', output)
        if (struct[i].fatherid === output.id && struct[i].departlevel === 2) {
            arr.push(struct[i])
        }
    }
    //console.log('arr:', arr)
    output.departments = arr
    //console.log("output",output)
    //找三级部门
    let len2 = output.departments.length
    for (let i = 0; i < len2; i++) {
        arr = []
        for (let j = 0; j < len; j++) {
            if (struct[j].fatherid === output.departments[i].id && struct[j].departlevel === 3) {
                arr.push(struct[j])
            }
        }
        output.departments[i].departments = arr
    }

    ctx.body = {
        data: [output],
        statusCode: 200,
    }
}

const approvalSendFile = async function (ctx) {
    const { useraccount } = ctx.state
    let { sendrecord_id, comments, result } = ctx.request.body// 绑定参数
    const config = getYamlConfig()
    // 判断审批权限
    if (judgeWhetherUserisLeader(useraccount)) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'success')
        }
        console.log('权限检查通过')
    } else {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess', 'getLeaderaccess', 'fail')
        }
        ctx.body = {
            message: "非部门领导",
            statusCode: 403
        }
        return
    }
    if (comments == null) comments = ""
    const res = await approveSendFile(useraccount, sendrecord_id, comments, result)
    let description = ''
    description = sendrecord_id + ' ' + comments + ' ' + result//日志细节
    console.log(description)
    if (res == "审批记录已更新，请刷新页面") {
        ctx.body = {
            message: "审批记录已更新，请刷新页面",
            statusCode: 202,
        }
    } else if (res == "审批完成") {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'approveSendFile', description, 'success')
        }
        ctx.body = {
            data: "审批完成",
            statusCode: 200,
        }
    } else {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'approveSendFile', sendrecordid.toString + comments + result, 'fail')
        }
        if (res == "审批超时") {
            ctx.body = {
                message: "审批超时",
                statusCode: 403
            }
        }
    }
}

const approvalPublishFile = async function (ctx) {
    const { useraccount } = ctx.state
    var { publishrecord_id, comments, result } = ctx.request.body// 绑定参数
    // 判断审批权限
    if (judgeWhetherUserisLeader(useraccount)) {
        if (config.log.needLog && config.log.userPermission) {
            //insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'success')
        }
        console.log('权限检查通过')
    } else {
        ctx.body = {
            message: "非部门管理员",
            statusCode: 403
        }
        if (config.log.needLog && config.log.userPermission) {
            //insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'fail')
        }
        return
    }
    let description = ''
    description = publishrecord_id + ' ' + comments + ' ' + result//日志细节
    if (comments === null) comments = ""
    const res = await approvePublishFile(useraccount, publishrecord_id, comments, result)

    if (res == "审批记录已更新，请刷新页面") {
        ctx.body = {
            data: "审批记录已更新，请刷新页面",
            statusCode: 202,
        }
    } else if (res == "审批完成") {
        if (config.log.needLog && config.log.userPermission) {
            //insertSysLog(useraccount, "", ctx.state.userIP,'approvePublishFile',description, 'success')
        }
        ctx.body = {
            data: "审批完成",
            statusCode: 200,
        }
    } else {
        if (config.log.needLog && config.log.userPermission) {
            //insertSysLog(useraccount, "", ctx.state.userIP,'approvePublishFile',description, 'fail')
        }
        if (res == "审批超时") {
            ctx.body = {
                message: "审批超时",
                statusCode: 403
            }
        }
    }
}



const changePublishFileStatus = async function (ctx) {
    try{
        const { useraccount } = ctx.state
        var { publishrecord_id } = ctx.request.body// 绑定参数
        const res = await checkPublishDeleteFile(useraccount, publishrecord_id)
        console.log(res);
        if (res == "文件状态已更新，请刷新页面") {
            ctx.body = {
                data: "文件状态已更新，请刷新页面",
                statusCode: 200,
            }
        } else if (res == "更新完成") {
            
            ctx.body = {
                data: "更新完成",
                statusCode: 200,
            }
        } else {
            
            if (res == "更新超时") {
                ctx.body = {
                    message: "更新超时",
                    statusCode: 403
                }
            }
        }
    }catch(error){
        console.error('更新发布文件状态错误: ', error);
    }
}

const changeSendFileStatus = async function (ctx) {
    try{
        const { useraccount } = ctx.state
        var { publishrecord_id } = ctx.request.body// 绑定参数
        const res = await checkSendDeleteFile(useraccount, publishrecord_id)
        console.log(res);
        if (res == "文件状态已更新，请刷新页面") {
            ctx.body = {
                data: "文件状态已更新，请刷新页面",
                statusCode: 200,
            }
        } else if (res == "更新完成") {
            
            ctx.body = {
                data: "更新完成",
                statusCode: 200,
            }
        } else {
            
            if (res == "更新超时") {
                ctx.body = {
                    message: "更新超时",
                    statusCode: 403
                }
            }
        }
    }catch(error){
        console.error('更新发送文件状态错误: ', error);
    }
}





const updatePublicKey = async function (ctx) {
    const { useraccount } = ctx.state
    const { publicKey, backkey } = ctx.request.body
 
    await updateKey(useraccount, publicKey, backkey)
    
    ctx.body = {
        data: '更新密钥成功',
        statusCode: 200
    }
}


const getUserPublicKey = async function (ctx) {
    const { userid } = ctx.state  //前端传入待查找用户id
    let pubkey = await getUserPubkeyById(userid)
    console.log('pubkey',pubkey)
    

    ctx.body = {
        data: pubkey,
        statusCode: 200
    }
    

}

const getMyspaceFilekey = async function (ctx) {
    const { fileid } = ctx.request.body  //前端传入待查文件id
    let filekey = await getFilekeyByFileid(fileid)
    

    ctx.body = {
        data: filekey,
        statusCode: 200
    }
    

}

const getReceiverKey = async function (ctx) {
    const { departmentid } = ctx.request.body

    let result = await getUserKeyByDepartmentID(departmentid)
    if (result.length > 0){
        ctx.body = {
            data: result,
            statusCode: 200
        }
    }else{
        ctx.body = {
            message: "该部门下没有用户",
            statusCode: 403
        }
    }

    

}


const getPublishKey = async function (ctx) {
    const { userid } = ctx.state 
    const { publishid } = ctx.request.query
    console.log('mapid',publishid) 

    let filekey = await getFileKeyByMapID(publishid, userid)
    ctx.body = {
        data: filekey,
        statusCode: 200
    }
}

const getSendKey = async function (ctx) {
    const { userid } = ctx.state 
    const { sendid } = ctx.request.query

    let filekey = await getFileKeyBySendMapID(sendid, userid)
    ctx.body = {
        data: filekey,
        statusCode: 200
    }
}

const getUserPublishKeyByUseraccount = async function (ctx) {
    const { useraccount } = ctx.params
    let pubkey = await getPublicKeyByUserAccount(useraccount)
    console.log('pubkey',pubkey)

    ctx.body = {
        data: pubkey,
        statusCode: 200
    }
}

const getAdminKey = async function (ctx) {
    
    let pubkey = await getPublicKeyByUserAccount('secadmin')
    console.log('pubkey',pubkey)
    

    ctx.body = {
        data: pubkey,
        statusCode: 200
    }
    

}

// getCurrentLeader 获取当前登录的用户所在部门的所有领导信息
const getCurrentLeader = async function (ctx) {
    const { useraccount } = ctx.state
    console.log('useraccount',useraccount)
    
    const res = await getUserInfo({ useraccount })
    console.log('deptid:',res.departmentid)
    let deptid = res.departmentid
    const leader = await getLeaderInfo(deptid)
    console.log('leader',leader)
    ctx.body = {
        data: leader,
        statusCode: 200,
    }
}


module.exports = {
    userLogin,
    userLogOut,
    userInfo,
    getCurrentUser,
    sendRecordAll,
    checkPublishPermission,
    filePublish,
    waitPublishFileList,
    publishFileList,
    uploadMySpace,
    mySpaceDownFile,
    receAllPublishFileList,
    recePublishFileList,
    fileList,
    fileSend,
    waitSendFileList,
    sendFileList,
    receAllSendFileList,
    receSendFileList,
    approvalSendFilelist,
    approvalPublishFilelist,
    getUsersByConditionPage,
    getAllDepartment,
    approvalSendFile,
    approvalPublishFile,
    changePublishFileStatus,
    changeSendFileStatus,
    deleteMySpaceFile,
    ShallodeleteMySpaceFile,
    updatePublicKey,
    getUserPublicKey,
    getMyspaceFilekey,
    getReceiverKey,
    getPublishKey,
    updatePassword,
    getAdminKey,
    getKey,
    getPublishKey,
    getUserPublishKeyByUseraccount,
    getSendKey,
    getCurrentLeader
}
