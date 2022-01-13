const jwt = require('../middleware/jwt')
const url = require('url');
const {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    addFilePublishRecord,
} = require('../service/user')

const {
    getSendRecordAll,
} = require('../service/sendrecord')

const {
    getDepartAll,
} = require('../service/department')

const {
    insertFileByUserID,
    getFileAll,
    getFileByFileID,
    downipfs,
} = require('../service/file')

const userAll = async function (ctx) {
    ctx.body = await getUserAll()
}

const userLogin = async function (ctx) {
    const { body } = ctx.request
    const { useraccount, userpassword } = ctx.request.body
    const u = await getUser(useraccount, userpassword)
    console.log('userLogin', u)
    if (u != null) {
        const userid = u.getDataValue('id')
        const token = jwt.setToken(userid, useraccount)
        ctx.body = token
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

const selectByCondition = async function (ctx) {
    const {
        index, size, searchname, searchdepart, searchaccount,
    } = ctx.request.body
    // 筛选条件
    let type = 0
    const message = ['', searchname, searchdepart, searchaccount]
    if (searchname !== '') { type = 1 }
    if (searchdepart !== '') { type = 2 }
    if (searchaccount !== '') { type = 3 }
    console.log(index, size, searchname, searchdepart, searchaccount)
    ctx.body = await getUserInfoByCondition(index, size, type, message[type])
}


const sendRecordAll = async function (ctx) {
    ctx.body = await getSendRecordAll()
}

const checkPublishPermission = async function (ctx) {
    const { useraccount, departmentID } = ctx.request.body
    const result = await getPublishPermission(useraccount, departmentID)
    if (result === 0) {
        ctx.body = '无该部门发布权限'
    } else {
        ctx.body = '成功获取该部门发布权限'
    }
}
const filePublish = async function (ctx) {
    const { useraccount, department_id, file_list } = ctx.request.body// 绑定参数
    // 判断发布权限
    for (let i = 0; i < department_id.length; i++) {
        const temp = await getPublishPermission(useraccount, department_id[i])
        if (temp === 0) {
            ctx.body = '权限错误'
            return
        }
    }
    console.log('权限检查通过')

    // 新增发布记录
    ctx.body = await addFilePublishRecord(useraccount, file_list, department_id)
}

// getCurrentUser 获取当前登录的用户信息
const getCurrentUser = async function (ctx) {
    const { useraccount } = ctx.state
    const { userid } = ctx.state
    const info = await getUserInfo(useraccount)
    ctx.body = info
}

const uploadMySpace = async function (ctx) {
    const { userid } = ctx.state
    // let body = ctx.request.body
    const body = {
        file_list: [
            { filename: 'icudtl.dat', classification: '核心商密', hash: 'abcdefgabcdefg', size: 123 },
            { filename: 'libEGL.dll', classification: '核心商密', hash: 'opqrstuvwcdefg', size: 565 },
        ],
    }
    // TODO 还需校验文件参数
    // 先只上传一个文件
    const f = body.file_list[0]
    const info = await insertFileByUserID(userid, f.filename, f.classification, f.hash, f.size)
    ctx.body = info
}
const sendrecordall = async function(ctx) {
    ctx.body = await getsendrecordAll()
}
const checkpublishpermission = async function(ctx) {
    let {useraccount,departmentID} = ctx.request.body
    result = await getpublishpermission(useraccount,departmentID)
    if(result==0){
        ctx.body= '无该部门发布权限'
    }else{
        ctx.body= '成功获取该部门发布权限'
    }
}
const filepublish = async function(ctx) {
    let body = ctx.request.body//绑定参数
    //判断发布权限
    for(let i=0;i<body.department_id.length;i++){
        let temp=await getpublishpermission(body.useraccount,body.department_id[i])
        if(temp==0){
            ctx.body ='权限错误'
            return
        }
    }
    console.log("权限检查通过")

    //新增发布记录
    ctx.body = await addfilepublishrecord(body.useraccount,body.file_list,body.department_id)
}

const mySpaceDownFile = async function (ctx) {
    //获取url参数
    var params = url.parse(ctx.request.url, true).query;
    
    //通过文件id得到文件信息
    const record = await getFileByFileID(params.file_id)
    console.log(record.getDataValue('ipfshash'))
    //连接ipfs进行下载
    //const file = await downipfs("QmTdmjQF5UijZDSF2J5XXXxHVWqKVXC6FHNbnvaK5mGF2N", "js.md")
    const file = await downipfs(record.ipfshash, record.filename)
    ctx.body = file
}

//获取url参数
function getQueryVariable(variable)
{
       var query = window.location.search.substring(1);
       var vars = query.split("&");
       for (var i=0;i<vars.length;i++) {
               var pair = vars[i].split("=");
               if(pair[0] == variable){return pair[1];}
       }
       return(false);
}

module.exports = {
    userAll,
    userLogin,
    userInfo,
    selectByCondition,
    getCurrentUser,
    sendRecordAll,
    checkPublishPermission,
    filePublish,
    uploadMySpace,
    mySpaceDownFile,
}
