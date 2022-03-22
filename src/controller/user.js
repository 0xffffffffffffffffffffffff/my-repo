const url = require('url')
const fs = require('fs')
const log4js = require("log4js");
const logger = log4js.getLogger("cheese");
const { resolve } = require('path')
const jwt = require('../middleware/jwt')
const { getYamlConfig } = require('../util/config')
const { insertSysLog } = require('../service/syslog')
const path = require('path')
const moment = require('moment')
const { Sequelize } = require('sequelize')
const {
    getFileIdByFileName,
    getFilesPageByFileName
} = require('../service/file')
const {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    judgeWhetherUserisLeader,
    getUserByCondition
} = require('../service/user')

const {
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist,
    approvePublishFile
} = require('../service/publishrecord')

const {
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist,
    approveSendFile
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
    fileExist
} = require('../util/path')

// user functions
const userAll = async function (ctx) {
    ctx.body = await getUserAll()
}

const userLogin = async function (ctx) {
    logger.debug("123")
    logger.info('324524')
    logger.error('12313')
    const { useraccount, userpassword } = ctx.request.body
    console.log('ctx.request.body', ctx.request.body)
    const u = await getUser(useraccount, userpassword)
    console.log('userLogin', u)
    if (u != null) {
        const userid = u.getDataValue('id')
        const token = jwt.setToken(userid, useraccount)
        console.log('userid:', userid, 'login.')
        const config = getYamlConfig()
        if (config.log.needLog && config.log.userLogin) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'userLogin', 'user login success', 'success')
        }
        ctx.body = {
            data: {
                token,
            },
            statusCode: 200,
        }
    } else {
        if (config.log.needLog && config.log.userLogin) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'userLogin', 'user login fail', 'fail')
        }
        ctx.body = 'login failed.\n'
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

//该函数疑似无用
const selectByCondition = async function (ctx) {
    const { departmentname, user_name, user_type } = ctx.request.body
    console.log(user_name, user_type)
    let query = {}
    // 前端传的是department_name，能否改成departmen_id ?
    // if (department_name != null) { 
    //     query['departmentid'] = department_name 
    // }
    if (user_name != null) {
        query['username'] = user_name
    }
    if (user_type != null) {
        query['usertype'] = user_type
    }
    // console.log('getUserInfoByCondition', index, size, query, user_name)
    let info = await getUserInfoByCondition(query)
    ctx.body = {
        data: info,
        statusCode: 200
    }
}

const getUsersByConditionPage = async function (ctx) {
    const { index, size } = ctx.params
    const { departname, username, usertype } = ctx.request.body
    console.log(username, usertype)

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
    //获取文件字段组成的列表(filename,classification,hash，size)
    const filelist_string = ctx.request.body.filelist

    //将string字段的文件列表转为json
    let filelist_json = JSON.parse(filelist_string)
    //length为上传的文件个数
    let length = filelist_json.filelist.length

    //文件信息入库
    for (let i = 0; i < length; i++) {
        f = filelist_json.filelist[i]
        const info = await insertFileByUserID(userid, f.filename, f.classification, f.hash, f.size)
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
            //let filePath = path.join(__dirname, '') + `/${files.name}`
            let filePath = path.join(dir) + `/${files.name}`
            // 创建可写流
            const upStream = fs.createWriteStream(filePath)
            // 可读流通过管道写入可写流
            reader.pipe(upStream)
        } else {
            for (const file of files) {
                const reader = fs.createReadStream(file.path)
                let filePath = path.join(__dirname, '') + `/${file.name}`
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
    // const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let files = []
    // 按文件名条件查询
    if (filename != null) {
        files = await getFileByFileNameAndUserID(userid, filename)
    } else {
        files = await getFilesPageByUserID(userid)
    }
    ctx.body = {
        count: files.length,
        data: files,
        statusCode: 200,
    }
}



// send functions
const sendRecordAll = async function (ctx) {
    ctx.body = await getSendRecordAll()
}

const fileSend = async function (ctx) {
    const { useraccount, userid } = ctx.state
    const { filelist, receiver } = ctx.request.body

    const fileSendConfig = getYamlConfig().fileSend
    const usersf = fileSendConfig.usersf
    if (usersf === 'open') {
        const res = await addFileSendRecord(userid, filelist, receiver)
        if (res == "添加发送记录失败") {
            if (config.log.needLog && config.log.userSend) {
                insertSysLog(useraccount, "", ctx.state.userIP, 'userSend', 'user send fail', 'fail')
            }
            ctx.body = {
                data: "文件发送失败",
                statusCode: 500,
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

    } else {
        ctx.body = {
            data: "全局设置用户禁止发送",
            statusCode: 500,
        }
    }


}

const waitSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const info = await getWaitSendFileList(userid, index, size)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const sendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const info = await getSendFileList(userid, index, size)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const receAllSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const info = await getReceAllSendFileList(userid, index, size)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const receSendFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const fileSendConfig = getYamlConfig().fileSend
    const userrf = fileSendConfig.userrf
    if (userrf === 'open') {
        const info = await getReceSendFileList(userid, index, size)
        ctx.body = {
            count: info.length,
            data: info,
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: '全局设置禁止用户接收文件',
            statusCode: 500,
        }
    }
}

// publish functions
const filePublish = async function (ctx) {
    const { useraccount } = ctx.state
    const { departmentid, filelist } = ctx.request.body// 绑定参数
    // 判断发布权限
    for (let i = 0; i < departmentid.length; i++) {
        const temp = await getPublishPermission(useraccount, departmentid[i])
        let depname= await getDepartmentNameByDepartmentId(departmentid[i])
        let description='get department publishpermission:' + depname //日志具体描述
        if (temp === 0) {
            if (config.log.needLog && config.log.userPublish) {
                insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission',description, 'fail')
            }
            ctx.body = {
                data: '权限错误',
                statusCode: 403,
            }
            return
        }
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission',description, 'success')
        }
    }
    console.log('权限检查通过')
    
    
    //插入记录
    const res = await addFilePublishRecord(useraccount, filelist, departmentid)

    //日志信息
    let description2=''
    for(let i=0;i<filelist.length;i++){
        description2=description2+filelist[i].filename+' '
    }
    description="file:"+description2+" department:"+departmentid //日志描述
    if (res == "添加发布记录失败") {
        if (config.log.needLog && config.log.userPublish){
            insertSysLog(useraccount, "", ctx.state.userIP, 'filePublish',description, 'fail')
        }
        ctx.body = {
            data: "文件发布失败",
            statusCode: 500,
        }
    } else {
        if (config.log.needLog && config.log.userPublish){
            insertSysLog(useraccount, "", ctx.state.userIP, 'filePublish',description, 'success')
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
    
    let depname= await getDepartmentNameByDepartmentId(departmentid)
    let description='get department publishpermission:' + depname //日志具体描述
    if (result === 0) {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission',description, 'fail')
        }
        ctx.body = {
            data: '无该部门发布权限',
            statusCode: 403,
        }
    } else {
        if (config.log.needLog && config.log.userPublish) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getPublishPermission',description, 'success')
        }
        ctx.body = {
            data: '成功获取该部门发布权限',
            statusCode: 200,
        }
    }
}



const waitPublishFileList = async function (ctx) {
    const { userid,useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}
    // if (filename != null) {
    //     let fileid = await getFileIdByFileName(filename)
    //     console.log(fileid)
    //     query['fileid'] = fileid
    // }

    const info = await getWaitPublishFileList(userid, index, size, query, filename)
    //日志
    //if (config.log.needLog && config.log.userPublish) {
    //    insertSysLog(useraccount, "", ctx.state.userIP, 'getWaitPublishFileList','getWaitPublishFileList', 'success')
    //}
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }

}



const publishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    console.log(userid)
    let query = {}

    const info = await getPublishFileList(userid, index, size, query, filename)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }

}



// 我的空间下载文件
const mySpaceDownFile = async function (ctx) {
    const { useraccount } = ctx.state

    //获取url参数
    const params = url.parse(ctx.request.url, true).query

    // 通过文件id得到文件信息
    const record = await getFileByFileID(params.fileid)
    console.log(record.getDataValue('ipfshash'))
    //连接ipfs进行下载
    let file = await downIpfs(record.ipfshash, record.filename)

    //console.log("打印出buffer：",file) 

    //读取配置文件，获取needBackUp字段
    const config = getYamlConfig()
    //根据配置文件，判断是否备份文件到本地
    if (config.needBackUp === true) {
        //备份到本地的路径名称
        let dir = moment(Date.now()).format('YYYYMMDD')
        //判断文件夹是否存在，若不存在则创建
        fileExist(dir)
        //备份文件到本地
        dist = path.join(dir, '/', record.filename)
        console.log("路径", dist)
        //fs.writeFileSync(record.filename, file)
        fs.writeFileSync(dist, file)

    }

    if (config.log.needLog && config.log.userDownload) {
        insertSysLog(useraccount, "", ctx.state.userIP, 'userDownload', 'user download success', 'success')
    }

    ctx.body = file

    //encodeURIComponent将文件名中的中文进行转码
    ctx.set({
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename=' + encodeURIComponent(record.filename),
        'Content-Length': record.size
    });

}





const receAllPublishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}

    const info = await getReceAllPublishFileList(userid, index, size, query, filename)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }

}



const recePublishFileList = async function (ctx) {
    //const { userid } = ctx.state
    const { useraccount } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}

    const info = await getRecePublishFileList(useraccount, index, size, query, filename)
    ctx.body = {
        count: info.length,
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

    let res = await judgeWhetherUserisLeader(useraccount)
    if (res === 0) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess','getLeaderaccess', 'fail')
        }
        ctx.body = {
            data: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403,
        }
        return
    }
    if (config.log.needLog && config.log.userPermission) {
        insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'success')
    }

    const info = await getApprovalSendFilelist(useraccount, index, size, query, filename)
    ctx.body = {
        count: info.length,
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

    let res = await judgeWhetherUserisLeader(useraccount)
    if (res === 0) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP, 'getLeaderaccess','getLeaderaccess', 'fail')
        }
        ctx.body = {
            data: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403,
        }
        return
    }
    if (config.log.needLog && config.log.userPermission) {
        insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'success')
    }

    const info = await getApprovalPublishFilelist(useraccount, index, size, query, filename)
    ctx.body = {
        count: info.length,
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
    console.log('arr:', arr)
    output.departments = arr
    console.log("output",output)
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
    console.log("output",output)
    // let output1 = [
    //     {
    //         "id": "1",
    //         "createdat": "33243",
    //         "updatedat": "21321",
    //         "deletedat": null,
    //         "fatherid": "0",
    //         "departlevel": 1,
    //         "departname": "南京晨光集团有限责任公司",
    //         "departdesc": "",
    //         "departorder": 100,
    //         "orgid": "",
    //         "usersendfile": "open",
    //         "userviewfile": "open",
    //         "users": null,
    //         "departments": [
    //             {
    //                 "id": "ac03f0f9-96b2-4a62-8ef5-4dc33b1f12d1",
    //                 "createdat": "2021-03-18 15:45:14",
    //                 "updatedat": "2021-04-07 20:39:29.015875",
    //                 "deletedat": null,
    //                 "fatherid": "1",
    //                 "departlevel": 2,
    //                 "departname": "数据中心",
    //                 "departdesc": "",
    //                 "departorder": 99,
    //                 "orgid": "",
    //                 "usersendfile": "open",
    //                 "userviewfile": "open",
    //                 "users": null,
    //                 "departments": []
    //             },
    //             {
    //                 "id": "e0564b26-26ec-4cfd-ba48-f14da0ac0fd9",
    //                 "createdat": "2021-04-17 20:00:17",
    //                 "updatedat": "2021-04-17 20:00:17",
    //                 "deletedat": null,
    //                 "fatherid": "1",
    //                 "departlevel": 2,
    //                 "departname": "运维部",
    //                 "departdesc": "",
    //                 "departorder": 99,
    //                 "orgid": "",
    //                 "usersendfile": "open",
    //                 "userviewfile": "open",
    //                 "users": null,
    //                 "departments": [
    //                     {
    //                         "id": "46d6ca01-bc72-4353-b582-5fa45fe6d653",
    //                         "createdat": "2021-04-17 20:00:40",
    //                         "updatedat": "2021-04-17 20:00:40",
    //                         "deletedat": null,
    //                         "fatherid": "e0564b26-26ec-4cfd-ba48-f14da0ac0fd9",
    //                         "departlevel": 3,
    //                         "departname": "区块链运维",
    //                         "departdesc": "",
    //                         "departorder": 98,
    //                         "orgid": "",
    //                         "usersendfile": "open",
    //                         "userviewfile": "open",
    //                         "users": null,
    //                         "departments": []
    //                     },
    //                     {
    //                         "id": "4d96518b-b8b8-44f8-8374-0ffcfbc4f088",
    //                         "createdat": "2021-04-17 20:00:51",
    //                         "updatedat": "2021-04-17 20:00:51",
    //                         "deletedat": null,
    //                         "fatherid": "e0564b26-26ec-4cfd-ba48-f14da0ac0fd9",
    //                         "departlevel": 3,
    //                         "departname": "大数据运维",
    //                         "departdesc": "",
    //                         "departorder": 98,
    //                         "orgid": "",
    //                         "usersendfile": "open",
    //                         "userviewfile": "open",
    //                         "users": null,
    //                         "departments": []
    //                     }
    //                 ]
    //             },
    //             {
    //                 "id": "ebd3a551-8e18-49a6-a16e-97d7ea27f85e",
    //                 "createdat": "2021-04-17 19:59:04",
    //                 "updatedat": "2021-04-17 19:59:04",
    //                 "deletedat": null,
    //                 "fatherid": "1",
    //                 "departlevel": 2,
    //                 "departname": "研发部 ",
    //                 "departdesc": "",
    //                 "departorder": 99,
    //                 "orgid": "",
    //                 "usersendfile": "open",
    //                 "userviewfile": "open",
    //                 "users": null,
    //                 "departments": [
    //                     {
    //                         "id": "56b77882-628a-406b-b8ca-4b8a8c3db37c",
    //                         "createdat": "2021-04-17 19:59:36",
    //                         "updatedat": "2021-04-27 21:15:50.477996",
    //                         "deletedat": null,
    //                         "fatherid": "ebd3a551-8e18-49a6-a16e-97d7ea27f85e",
    //                         "departlevel": 3,
    //                         "departname": "客户端研发",
    //                         "departdesc": "",
    //                         "departorder": 98,
    //                         "orgid": "",
    //                         "usersendfile": "open",
    //                         "userviewfile": "open",
    //                         "users": null,
    //                         "departments": []
    //                     },
    //                     {
    //                         "id": "9167574a-ec37-49f0-bd72-e87b4e02b23a",
    //                         "createdat": "2021-04-17 19:59:52",
    //                         "updatedat": "2021-04-17 19:59:52",
    //                         "deletedat": null,
    //                         "fatherid": "ebd3a551-8e18-49a6-a16e-97d7ea27f85e",
    //                         "departlevel": 3,
    //                         "departname": "服务端研发",
    //                         "departdesc": "",
    //                         "departorder": 98,
    //                         "orgid": "",
    //                         "usersendfile": "open",
    //                         "userviewfile": "open",
    //                         "users": null,
    //                         "departments": []
    //                     }
    //                 ]
    //             }
    //         ]
    //     }
    // ]
    // console.log("对比",output1)
    ctx.body = {
        data: [output],
        statusCode: 200,
    }
}

const approvalSendFile = async function (ctx) {
    const { useraccount } = ctx.state
    const { sendrecordid, comments, result } = ctx.request.body// 绑定参数
    // 判断审批权限
    if (judgeWhetherUserisLeader(useraccount)) {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'success')
        }
        console.log('权限检查通过')
    } else {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'fail')
        }
        ctx.body = {
            data: "非部门领导",
            statusCode: 403,
        }
        return
    }

    const res = await approveSendFile(useraccount, sendrecordid, comments, result)
    let description = ''
    description  = sendrecordid+' '+comments+' '+result//日志细节
    console.log(description)
    if (res == "审批记录已更新，请刷新页面") {
        ctx.body = {
            data: "审批记录已更新，请刷新页面",
            statusCode: 202,
        }
    } else if (res == "审批完成") {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP,'approveSendFile',description, 'success')
        }
        ctx.body = {
            data: "审批完成",
            statusCode: 200,
        }
    } else {
        if (config.log.needLog && config.log.userPermission) {
            insertSysLog(useraccount, "", ctx.state.userIP,'approveSendFile',sendrecordid.toString+comments+result, 'fail')
        }
        if (res == "审批超时") {
            ctx.body = {
                data: "审批超时",
                statusCode: 500,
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
            data: "非部门管理员",
            statusCode: 403,
        }
        if (config.log.needLog && config.log.userPermission) {
            //insertSysLog(useraccount, "", ctx.state.userIP,'getLeaderaccess','getLeaderaccess', 'fail')
        }
        return
    }
    let description = ''
    description  = publishrecord_id+' '+comments+' '+result//日志细节
    if(comments===null)comments=""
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
                data: "审批超时",
                statusCode: 500,
            }
        }
    }
}

module.exports = {
    userAll,
    userLogin,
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
    selectByCondition,
    getAllDepartment,
    approvalSendFile,
    approvalPublishFile
}
