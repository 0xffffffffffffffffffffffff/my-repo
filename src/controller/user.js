const url = require('url')
const context = require('koa/lib/context')
const jwt = require('../middleware/jwt')
const {
    getFileIdByFileName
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
    getSendRecordAll,
} = require('../service/sendrecord')

const {
    getDepartAll, getDepartmentIdByDepartmentName,getDepartmentInfo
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
    const { user_account, user_password } = ctx.request.body
    console.log('ctx.request.body', ctx.request.body)
    console.log('ctx.request', ctx.request)
    const u = await getUser(user_account, user_password)
    console.log('userLogin', u)
    if (u != null) {
        const userid = u.getDataValue('id')
        const token = jwt.setToken(userid, user_account)
        console.log('userid:' , userid, 'login.')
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
    const res = await getUserInfo(useraccount)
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
    let info = await getUserInfoByCondition(index, size, query)
    ctx.body = {
        data: info,
        statusCode: 200
    }
}

// myspace functions
const uploadMySpace = async function (ctx) {
    const { userid } = ctx.state
    // const userid = 101 // 使用zhangsan101测试
    const { file_list } = ctx.request.body
    // const  file_list  = ctx.request.body
    console.log(ctx.request.body, file_list)
    for (const f of file_list) {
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

// 获取url参数
function getQueryVariable(variable) {
    const query = window.location.search.substring(1)
    const vars = query.split('&')
    for (let i = 0; i < vars.length; i++) {
        const pair = vars[i].split('=')
        if (pair[0] == variable) { return pair[1] }
    }
    return (false)
}

// send functions
const sendRecordAll = async function (ctx) {
    ctx.body = await getSendRecordAll()
}

const sendFile = async function (ctx) {
    const userid = 101 // 使用zhangsan101测试
    // const { userid } = ctx.state
    const { file_list } = ctx.request.body
    console.log(ctx.request.body, file_list)
    for (const f of file_list) {
        const info = await insertFileByUserID(userid, f.filename, f.classification, f.hash, f.size)
        console.log('uploadMySpace', info)
    }
    ctx.body = '上传到我的空间'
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

const waitPublishFileList = async function (ctx) {
    // 绑定参数
    const { body } = ctx.request
    const { index } = ctx.params
    const { size } = ctx.params
    const {file_name,department_name}=ctx.request.body
    let query={}
    if(file_name!=null ){
        let fileid=await getFileIdByFileName(file_name)
        query['fileid'] = fileid 
    }
    if(department_name!=null){
        let departmentid=await getDepartmentIdByDepartmentName(department_name)
        query['pubdeptid']=departmentid
    }
    const info = await getWaitPublishFileList(body.useraccount, index, size,query)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const publishFileList = async function (ctx) {
    const { body } = ctx.request// 绑定参数
    const { index } = ctx.params
    const { size } = ctx.params
    const {file_name,department_name}=ctx.request.body
    let query={}
    if(file_name!=null ){
        let fileid=await getFileIdByFileName(file_name)
        query['fileid'] = fileid 
    }
    if(department_name!=null){
        let departmentid=await getDepartmentIdByDepartmentName(department_name)
        query['pubdeptid']=departmentid
    }
    const info = await getPublishFileList(body.useraccount, index, size,query)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

// 我的空间下载文件
const mySpaceDownFile = async function (ctx) {
    // 获取url参数
    const params = url.parse(ctx.request.url, true).query

    // 通过文件id得到文件信息
    const record = await getFileByFileID(params.file_id)
    console.log(record.getDataValue('ipfshash'))
    // 连接ipfs进行下载
    const file = await downIpfs(record.ipfshash, record.filename)
    ctx.body = file
}

// 待删除，与上面重复了
const fileList2 = async function (ctx) {
    // 绑定参数
    const {
        index, size, searchname,
    } = ctx.request.body
    // 筛选条件
    let type = 0
    const message = ['', searchname]
    if (searchname !== '') { type = 1 }
    console.log(index, size, searchname)
    const files = await getFilesInfoByConditionPage(index, size, type, message[type])
    ctx.body = {
        count: files.length,
        data: files,
        statusCode: 200,
    }
}

const receAllPublishFileList = async function (ctx) {
    const { body } = ctx.request// 绑定参数
    const { index } = ctx.params
    const { size } = ctx.params
    const {file_name,department_name}=ctx.request.body
    let query={}
    if(file_name!=null ){
        let fileid=await getFileIdByFileName(file_name)
        query['fileid'] = fileid 
    }
    if(department_name!=null){
        let departmentid=await getDepartmentIdByDepartmentName(department_name)
        query['pubdeptid']=departmentid
    }
    const info = await getReceAllPublishFileList(body.useraccount, index, size,query)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const recePublishFileList = async function (ctx) {
    const { body } = ctx.request// 绑定参数
    const { index } = ctx.params
    const { size } = ctx.params
    const {file_name,department_name}=ctx.request.body
    let query={}
    if(file_name!=null ){
        let fileid=await getFileIdByFileName(file_name)
        query['fileid'] = fileid 
    }
    if(department_name!=null){
        let departmentid=await getDepartmentIdByDepartmentName(department_name)
        query['pubdeptid']=departmentid
    }
    const info = await getRecePublishFileList(body.useraccount, index, size,query)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }
}

const approvalPublishFilelist = async function (ctx) {
    const { body } = ctx.request// 绑定参数
    const { index } = ctx.params
    const { size } = ctx.params
    const {file_name,department_name}=ctx.request.body
    let query={}
    if(file_name!=null ){
        let fileid=await getFileIdByFileName(file_name)
        query['fileid'] = fileid 
    }
    if(department_name!=null){
        let departmentid=await getDepartmentIdByDepartmentName(department_name)
        query['pubdeptid']=departmentid
    }
    let res = await judgeWhetherUserisLeader(body.useraccount)
    if(res===0)
    {
        ctx.body = {
            data: '本用户非部门领导，如需更改请联系安全员',
            statusCode: 403,
        }
        return
    }
    const info = await getApprovalPublishFilelist(body.useraccount, index, size,query)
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
    for(let i=0;i<len;i++){
        if(struct[i].fatherid===0 && struct[i].departlevel===1){
            output=struct[i]
            break
        }
    }
    //找到二级部门
    var arr = []
    for(let i=0;i<len;i++){
        if(struct[i].fatherid===output.id && struct[i].departlevel===2){
            arr.push(struct[i])
        }
    }
    output.departments=arr
    //找三级部门
    let len2=output.departments.length
    for(let i=0;i<len2;i++){
        arr=[]
        for(let j=0;j<len;j++){
            if(struct[j].fatherid===output.departments[i].id && struct[j].departlevel===3){
                arr.push(struct[j])
            }
        }
        output.departments[i].departments=arr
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
    sendFile,
    approvalPublishFilelist,
    getUsersByConditionPage,
    selectByCondition,
    getAllDepartment
}
