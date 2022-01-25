const url = require('url')

const createError = require('http-errors')
const fs = require('fs')
const Duplex = require('stream').Duplex;
const context = require('koa/lib/context')
const { resolve } = require('path');
const jwt = require('../middleware/jwt')
const YAML = require('yamljs')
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
    judgeWhetherUserisLeader
} = require('../service/user')

const {
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist
} = require('../service/publishrecord')

const {
    addFileSendRecord,
    getWaitSendFileList,
    getSendFileList,
    getReceAllSendFileList,
    getReceSendFileList,
    getApprovalSendFilelist
} = require('../service/sendrecord')

const {
    getDepartAll, getDepartmentIdByDepartmentName, getDepartmentInfo
} = require('../service/department')

const {
    insertFileByUserID,
    getFileAll,
    getFileByFileID,
    downIpfs,
    getFilesPageByUserID,
    getFilesInfoByConditionPage,
} = require('../service/file')
const { query } = require('koa/lib/request')

// user functions
const userAll = async function (ctx) {
    ctx.body = await getUserAll()
}

const userLogin = async function (ctx) {
    const { useraccount, userpassword } = ctx.request.body
    console.log('ctx.request.body', ctx.request.body)
    console.log('ctx.request', ctx.request)
    const u = await getUser(useraccount, userpassword)
    console.log('userLogin', u)
    if (u != null) {
        const userid = u.getDataValue('id')
        const token = jwt.setToken(userid, useraccount)
        console.log('userid:', userid, 'login.')
        ctx.body = {
            data: {
                token,
            },
            statusCode: 200,
        }
    } else {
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
    // const useraccount = 'zhangsan101'
    const { useraccount } = ctx.state
    const { userid } = ctx.state
    const res = await getUserInfo({ useraccount })
    ctx.body = {
        data: res.dataValues,
        statusCode: 200,
    }
}
const selectByCondition = async function (ctx) {
    const { department_name, user_name, user_type } = ctx.request.body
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
    const { department_name, username, usertype } = ctx.request.body
    console.log(username, usertype)
    const query = {}
    // 前端传的是department_name，能否改成departmen_id ?
    // if (department_name != null) {
    //     query['departmentid'] = department_name
    // }
    if (username != null) {
        query.username = username
    }
    if (usertype != null) {
        query.usertype = usertype
    }
    console.log('getUserInfoByCondition', index, size, query, username)
    const info = await getUserInfoByCondition(index, size, query)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

// myspace functions
const uploadMySpace = async function (ctx) {
    const { userid } = ctx.state
    // const userid = 101 // 使用zhangsan101测试
    const { filelist } = ctx.request.body
    // const  filelist  = ctx.request.body
    console.log(ctx.request.body, filelist)
    for (const f of filelist) {
        const info = await insertFileByUserID(userid, f.filename, f.classification, f.hash, f.size)
        console.log('uploadMySpace', info)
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
    const files = await getFilesPageByUserID(userid)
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
    // const userid = 101 // 使用zhangsan101测试
    const { userid } = ctx.state
    const { filelist, receiver } = ctx.request.body
    const res = await addFileSendRecord(userid, filelist, receiver)
    ctx.body = {
        data: res,
        statusCode: 200,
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
    const info = await getReceSendFileList(userid, index, size)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

// publish functions
const filePublish = async function (ctx) {
    const { useraccount, departmentID, fileList } = ctx.request.body// 绑定参数
    // 判断发布权限
    for (let i = 0; i < departmentID.length; i++) {
        const temp = await getPublishPermission(useraccount, departmentID[i])
        if (temp === 0) {
            ctx.body = {
                data: '权限错误',
                statusCode: 403,
            }
            return
        }
    }
    console.log('权限检查通过')

    // 新增发布记录(需要改为链上插入)

    const res = await addFilePublishRecord(useraccount, fileList, departmentID)
    ctx.body = {
        data: res,
        statusCode: 200,
    }
}

const checkPublishPermission = async function (ctx) {
    const { useraccount, departmentID } = ctx.request.body
    const result = await getPublishPermission(useraccount, departmentID)
    if (result === 0) {
        ctx.body = {
            data: '无该部门发布权限',
            statusCode: 403,
        }
    } else {
        ctx.body = {
            data: '成功获取该部门发布权限',
            statusCode: 200,
        }
    }
}

// const waitPublishFileList = async function (ctx) {
//     // 绑定参数
//     const { body } = ctx.request
//     const { index } = ctx.params
//     const { size } = ctx.params
//     const {file_name,department_name}=ctx.request.body
//     let query={}
//     if(file_name!=null ){
//         let fileid=await getFileIdByFileName(file_name)
//         query['fileid'] = fileid 
//     }
//     if(department_name!=null){
//         let departmentid=await getDepartmentIdByDepartmentName(department_name)
//         query['pubdeptid']=departmentid
//     }
//     const info = await getWaitPublishFileList(body.useraccount, index, size,query)
//     ctx.body = {
//         count: info.length,
//         data: info,
//         statusCode: 200,
//     }
// }

const waitPublishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
    let query = {}
    // if (filename != null) {
    //     let fileid = await getFileIdByFileName(filename)
    //     console.log(fileid)
    //     query['fileid'] = fileid
    // }

    const info = await getWaitPublishFileList(userid, index, size, query, filename)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }

}

// const publishFileList = async function (ctx) {
//     const { body } = ctx.request// 绑定参数
//     const { index } = ctx.params
//     const { size } = ctx.params
//     const { filename, departmentname } = ctx.request.body
//     let query = {}
//     if (filename != null) {
//         let fileid = await getFileIdByFileName(filename)
//         query['fileid'] = fileid
//     }
//     if (departmentname != null) {
//         let departmentid = await getDepartmentIdByDepartmentName(departmentname)
//         query['pubdeptid'] = departmentid
//     }
//     const info = await getPublishFileList(body.useraccount, index, size, query)
//     ctx.body = {
//         count: info.length,
//         data: info,
//         statusCode: 200,
//     }
// }

const publishFileList = async function (ctx) {
    const { userid } = ctx.state
    const { index, size } = ctx.params
    const { filename } = ctx.request.body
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
    //获取url参数
    const params = url.parse(ctx.request.url, true).query

    // 通过文件id得到文件信息
    const record = await getFileByFileID(params.fileid)
    console.log(record.getDataValue('ipfshash'))
    //连接ipfs进行下载
    let file = await downIpfs(record.ipfshash, record.filename)

    //console.log("打印出buffer：",file) 

    //读取配置文件，获取needBackUp字段
    nativeObject = YAML.load('config.yaml');

    jsonstr = JSON.stringify(nativeObject);
    theJson = JSON.parse(jsonstr, null);

    //根据配置文件，判断是否备份文件到本地
    if (theJson.needBackUp === true) {
        //备份文件到本地
        fs.writeFileSync(record.filename, file)

    }

    ctx.body = file

    //encodeURIComponent将文件名中的中文进行转码
    ctx.set({
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename=' + encodeURIComponent(record.filename),
        'Content-Length': record.size
    });

}



// const receAllPublishFileList = async function (ctx) {
//     const { body } = ctx.request// 绑定参数
//     const { index } = ctx.params
//     const { size } = ctx.params
//     const { file_name, department_name } = ctx.request.body
//     let query = {}
//     if (file_name != null) {
//         let fileid = await getFileIdByFileName(file_name)
//         query['fileid'] = fileid
//     }
//     if (department_name != null) {
//         let departmentid = await getDepartmentIdByDepartmentName(department_name)
//         query['pubdeptid'] = departmentid
//     }
//     const info = await getReceAllPublishFileList(body.useraccount, index, size, query)
//     ctx.body = {
//         count: info.length,
//         data: info,
//         statusCode: 200,
//     }
// }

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

// const recePublishFileList = async function (ctx) {
//     const { body } = ctx.request// 绑定参数
//     const { index } = ctx.params
//     const { size } = ctx.params
//     const { file_name, department_name } = ctx.request.body
//     let query = {}
//     if (file_name != null) {
//         let fileid = await getFileIdByFileName(file_name)
//         query['fileid'] = fileid
//     }
//     if (department_name != null) {
//         let departmentid = await getDepartmentIdByDepartmentName(department_name)
//         query['pubdeptid'] = departmentid
//     }
//     const info = await getRecePublishFileList(body.useraccount, index, size, query)
//     ctx.body = {
//         count: info.length,
//         data: info,
//         statusCode: 200,
//     }
// }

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
        ctx.body = {
            data: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403,
        }
        return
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
        ctx.body = {
            data: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403,
        }
        return
    }
    
    const info = await getApprovalPublishFilelist(useraccount, index, size, query, filename)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const getAllDepartment = async function (ctx) {
    let res
    res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    //console.log(struct)
    let output
    //找到一级部门
    for (let i = 0; i < len; i++) {
        if (struct[i].fatherid === 0 && struct[i].departlevel === 1) {
            output = struct[i]
            break
        }
    }
    //找到二级部门
    var arr = []
    for (let i = 0; i < len; i++) {
        if (struct[i].fatherid === output.id && struct[i].departlevel === 2) {
            arr.push(struct[i])
        }
    }
    output.departments = arr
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
        data: output,
        statusCode: 200,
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
    getAllDepartment
}
