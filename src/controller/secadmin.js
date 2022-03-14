const {
    getUserInfoByConditionPage,
    updateUserPassword,
    resetPassword,
    getExceptionUsers,
    RemoveException,
    getUserIdByAccount
} = require('../service/user')

const {
    getDepartAll,
} = require('../service/department')

const {
    getSysLogListPage,
} = require('../service/syslog')

const {
    GetAllUserConfig,
    updateConfig
} = require('../service/globalconfig')

const { Sequelize } = require('sequelize')

const { getConfig, setConfig } = require('../util/config')

// 更新用户密码
const updatePassword = async function (ctx) {

   
    const {
        useraccount, userpassword, new_password
    } = ctx.request.body

     
    const u = await updateUserPassword(useraccount, userpassword, new_password)

    if (u == true){
        ctx.body = {
            data: "更新用户成功",
            statusCode: 200,
        }
    }else{
        ctx.body = {
            data: u,
            statusCode: 500,
        }
    }   
}

//重置密码（用户管理-权限设置-重置密码）
const resetUserPassword = async function (ctx) {

   
    const {
        useraccount
    } = ctx.request.body
       
    const u = await resetPassword(useraccount)

    if (u == true){
        ctx.body = {
            data: "重置用户成功",
            statusCode: 200,
        }
    }else{
        ctx.body = {
            data: u,
            statusCode: 500,
        }
    }   
}


//多条件查询用户 //姓名，账号，部门，密集
const getUsersByConditionPage = async function (ctx) {
    const { index, size } = ctx.params
    const { departname, username, useraccount, usertype, userconfidentiality } = ctx.request.body
    console.log(username, usertype)

    const { Op } = Sequelize

    let query = []

    if (username != null && username != "") {
        query.push({
            username: { [Op.like]: `%${username}%` }
        })
    }
    if (useraccount != null && useraccount != "") {
        query.push({
            useraccount: { [Op.like]: `%${useraccount}%` }
        })
    }
    if (usertype != null && usertype != "") {
        query.push({
            usertype: { [Op.like]: `%${usertype}%` }
        })
    }
    if (userconfidentiality != null && userconfidentiality != "") {
        query.push({
            userconfidentiality: userconfidentiality
        })
    }

    const info = await getUserInfoByConditionPage(index, size, query, departname)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

//多条件查询用户 //姓名，账号，部门，密集
const getAllExceptionUsers = async function (ctx) {
    const { index, size } = ctx.params

    const info = await getExceptionUsers(index, size)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}


//获取所有部门信息(以嵌套结构体形式返回)  //组织机构管理模块用到这个功能(以结构体形式显示所有部门)
const getAllDepartment = async function (ctx) {
    let res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    //console.log(struct)
    let output = {}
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
        console.log('output:', output)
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
        data: [output],
        statusCode: 200,
    }
}

const getSyslogList = async function (ctx) {
    console.log('getSyslogList', ctx.query)
    const { index, size } = ctx.query
    const list = await getSysLogListPage(index, size)
    ctx.body = {
        data: {
            logs: list.rows,
            total: list.count,
        },
        statusCode: 200,
    }
}

const globalFileSendSetting = async function (ctx) {
    const { user_send_file, default_choose_user, user_receive_file } = ctx.query
    const { fileSend } = getConfig()
    if (user_send_file != null) {
        setConfig({
            fileSend: Object.assign(fileSend, {
                usersf: user_send_file
            }) 
        })
    }
    if (default_choose_user != null) {
        setConfig({
            fileSend: Object.assign(fileSend, {
                defaultcu: default_choose_user
            }) 
        })
    }
    if (user_receive_file != null) {
        setConfig({
            fileSend: Object.assign(fileSend, {
                userrf: user_receive_file
            }) 
        })
    }
}

//获取全局配置（用户管理-认证设置）
const getGlobalConfig = async function (ctx) {
    
    const info = await GetAllUserConfig()
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}


// 更新全局配置（用户管理-认证设置）
const updateGlobalConfig = async function (ctx) {

    const {
        id, pwdlen, pwdnum, pwdvp
    } = ctx.request.body
    
    const u = await updateConfig(id, pwdlen, pwdnum, pwdvp)


    ctx.body = {
        data: "更新全局配置成功",
        statusCode: 200,
    }
}



const removeExceptionUser = async function (ctx) {

    const {user_account} = ctx.params
    //const {account} = ctx.request.body
    //const {account} = ctx.request.query

    console.log("账号",user_account)
    
    const u = await RemoveException(user_account)


    ctx.body = {
        data: "解除锁定成功",
        statusCode: 200,
    }
}



module.exports = {
    updatePassword,
    getUsersByConditionPage,
    getAllDepartment,
    getSyslogList,
    globalFileSendSetting,
    getGlobalConfig,
    updateGlobalConfig,
    resetUserPassword,
    getAllExceptionUsers,
    removeExceptionUser
}
