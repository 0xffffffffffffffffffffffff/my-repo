const {
    getUserInfoByConditionPage,
    updateUserPassword,
    resetPassword,
    getExceptionUsers,
    removeException,
    getUserIdByAccount,
    updateUserSpace,
    updateDepartAdmin,
    deleteDepartAdminOrLeader,
    publicLevelSetting,
    getAdminIP,
    updateIP,
} = require('../service/user')

const {
    getDepartAll,
    getDepartmentByID,
    updateDepartmentFileSetting
} = require('../service/department')

const {
    getSysLogListPage,
    exportLogExcel,
    getAllSysLog
} = require('../service/syslog')

const {
    getAllGlobalConfig,
    updateConfig,
    updateGlobalSendFileSetting
} = require('../service/globalconfig')

const {
    selectOnePermissionByPath,
    getOnePermission
} = require('../service/permission')

const { Sequelize } = require('sequelize')

const { getYamlConfig } = require('../util/config')

const fs = require('fs')
const moment = require('moment')

const casbin = require('casbin')
const CasbinRpcAdapter = require('../util/adapter')
const path = require('path')
const modelPath = path.join(__dirname, './rbac_model.conf')
const Enforcer = require('../service/enforcer')

//const enforcer = await casbin.newEnforcer(modelPath, new CasbinRpcAdapter())


// 更新用户密码
const updatePassword = async function (ctx) {


    const {
        useraccount, userpassword, new_password
    } = ctx.request.body


    const u = await updateUserPassword(useraccount, userpassword, new_password)

    if (u == true) {
        ctx.body = {
            data: "更新用户成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            message: u,
            statusCode: 403
        }
    }
}

//重置密码（用户管理-权限设置-重置密码）
const resetUserPassword = async function (ctx) {


    const {
        useraccount, mnemonicword
    } = ctx.request.body

    const u = await resetPassword(useraccount, mnemonicword)

    if (u == true) {
        ctx.body = {
            data: "重置用户成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            message: u,
            statusCode: 403
        }
    }
}


//多条件查询用户 //姓名，账号，部门，密集
const getUsersByConditionPage = async function (ctx) {
    const { index, size } = ctx.params
    const { departname, username, useraccount, usertype, userconfidentiality } = ctx.request.body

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
    query.push({
        [Op.or]: [{ dat: "" }, { dat: null }]
    })

    const info = await getUserInfoByConditionPage(index, size, query, departname)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}

//查询所有锁定的用户
const getAllExceptionUsers = async function (ctx) {
    const { index, size } = ctx.params

    const info = await getExceptionUsers(index, size)
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}


//获取所有部门信息(以嵌套结构体形式返回)  
const getAllDepartment = async function (ctx) {

    let res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    //console.log(struct)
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

//获取全局配置（用户管理-认证设置）
const getGlobalConfig = async function (ctx) {

    const info = await getAllGlobalConfig()
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}


// 更新全局配置（用户管理-认证设置）
const updateGlobalConfig = async function (ctx) {

    const {
        pwdlen, pwdnum, pwdvp
    } = ctx.request.body
    const u = await updateConfig(pwdlen, pwdnum, pwdvp)

    ctx.body = {
        data: "更新全局配置成功",
        statusCode: 200,
    }
}



const removeExceptionUser = async function (ctx) {

    const { user_account } = ctx.params

    const u = await removeException(user_account)


    ctx.body = {
        data: "解除锁定成功",
        statusCode: 200,
    }
}


// 更新用户
const updateUsersInfo = async function (ctx) {

    const {
        useraccount, usertotalspace
    } = ctx.request.body

    const u = await updateUserSpace(useraccount, usertotalspace)


    ctx.body = {
        data: "更新用户成功",
        statusCode: 200,
    }
}




//导出日志为excel表
const exportSysLog = async function (ctx) {

    //获取除三员外的所有用户信息，以json形式返回
    const syslog = await getAllSysLog()

    //获取当前时间
    let date = moment(Date.now()).format('YYYY年MM月DD日')

    let fileName = `日志${date}`

    //读取配置文件，获取output_path字段
    const config = getYamlConfig()
    let filePath = config.output_path

    //将用户数据导出为excel表，excel表在output_path路径下
    const fileSize = await exportLogExcel(syslog, date, filePath)

    //读取文件发送给前端
    let xlsx = fs.readFileSync(`${filePath}/日志${date}.xlsx`)

    ctx.body = xlsx

    //encodeURIComponent将文件名中的中文进行转码
    ctx.set({
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename=' + encodeURIComponent(fileName) + ".xlsx",
        'Content-Length': fileSize
    });

}

//主要是获取info中的发送文件字段和发布文件字段
const getDepartmentFileSetting = async function (ctx) {
    //const { userid } = ctx.state
    const { department_id } = ctx.params


    if (department_id == 0 || department_id == null) {
        ctx.body = {
            message: "获取前端参数失败",
            statusCode: 401
        }
        return
    }

    const info = await getDepartmentByID(department_id)
    ctx.body = {
        data: info,
        statusCode: 200,
    }

}


const userFileSendSetting = async function (ctx) {

    const {
        usersf, defaultcu, userrf
    } = ctx.request.body

    if (usersf == null && defaultcu == null && userrf == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401
        }
        return
    }

    const u = await updateGlobalSendFileSetting(usersf, defaultcu, userrf)

    ctx.body = {
        data: "更新全局文件配置成功",
        statusCode: 200,
    }
}


const allocateDepartAdmin = async function (ctx) {

    const {
        useraccount, departmentid, usertype
    } = ctx.request.body

    if (useraccount == null || departmentid == null || usertype == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401,
        }
        return
    }


    const result = await updateDepartAdmin(useraccount, departmentid, usertype)

    if (result == "成功") {
        ctx.body = {
            data: "分配管理员成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: result,
            statusCode: 200,
        }
    }


}


const deleteDepartAdmin = async function (ctx) {

    const {
        useraccount, departmentid
    } = ctx.request.body

    let url = ctx.request.url

    if (useraccount == null || departmentid == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401
        }
        return
    }
    let usertype = ""
    let leader = url.indexOf("departleader") != -1
    let admin = url.indexOf("departadmin") != -1
    if (leader == true) {
        usertype = "领导"
    }
    if (admin == true) {
        usertype = "管理员"
    }

    if (usertype == "") {
        ctx.body = {
            message: "url路径错误",
            statusCode: 403
        }
        return
    }

    const result = await deleteDepartAdminOrLeader(useraccount, departmentid, usertype)

    if (result == "成功") {
        ctx.body = {
            data: "删除管理员成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: result,
            statusCode: 200,
        }
    }

}



const adminPublishLevelSetting = async function (ctx) {

    const {
        useraccount, publishlevel
    } = ctx.request.body

    if (useraccount == null || publishlevel == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401
        }
        return
    }


    const result = await publicLevelSetting(useraccount, publishlevel)

    if (result == "成功") {
        ctx.body = {
            data: "更改管理发布等级成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: result,
            statusCode: 200,
        }
    }



}


const adminIPList = async function (ctx) {

    const info = await getAdminIP()
    ctx.body = {
        data: info,
        statusCode: 200,
    }
}


// 更新管理员IP
const updateAdminIP = async function (ctx) {

    const {
        admin_account, ip_address
    } = ctx.request.body

    if (admin_account == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401
        }
        return
    }

    const result = await updateIP(admin_account, ip_address)

    if (result == "成功") {
        ctx.body = {
            data: "更新管理员IP成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: result,
            statusCode: 200,
        }
    }



}


// 更新部门的文件设置
const departmentFileSetting = async function (ctx) {

    const {
        departmentid, usersendfile, userviewfile
    } = ctx.request.body

    if (departmentid == null) {
        ctx.body = {
            message: "未获取到前端参数",
            statusCode: 401
        }
        return
    }

    const result = await updateDepartmentFileSetting(departmentid, usersendfile, userviewfile)

    if (result == "成功") {
        ctx.body = {
            data: "更新部门文件设置成功",
            statusCode: 200,
        }
    } else {
        ctx.body = {
            data: result,
            statusCode: 200,
        }
    }




}

const getPartPermissionPage = async function (ctx) {
    //const e = await casbin.newEnforcer("./rbac_model.conf", "./rbac_policy.csv")
    const enforcer = await Enforcer.getEnforcer()
    // const enforcer = await casbin.newEnforcer(modelPath, new CasbinRpcAdapter())
    // tarcker会将链上的casbin_rule表拉到sqlite中
    // 从sqlite中加载策略
    // 在适配器util/adapter.js中重写了loadPolicy方法
    // await enforcer.loadPolicy()

    //1. 多条件查询用户（姓名，账号，部门，密集）
    const { index, size } = ctx.params
    const { departname, username, useraccount, usertype, userconfidentiality } = ctx.request.body
    console.log(username, usertype)

    const { Op } = Sequelize
    //定义动态数组，用户添加搜索框里的参数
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

    query.push({
        [Op.or]: [{ dat: "" }, { dat: null }]
    })
    //查询到user
    const d = await getUserInfoByConditionPage(index, size, query, departname)
    const user = d.rows
    //定义json对象
    let json = {}
    //定义最后传给前端的ctx.body中的data
    let data = []

    //遍历用户
    for (let i = 0; i < user.length; i++) {
        let forbiddenPermission = {
            send_file: false,
            release_file: false,
            receive_file: false,
            view_file: false,
        }
        //通过用户账号等于casbin中的v0，得到用户策略（casbin中的所有信息）,userPolicy格式：
        // [
        //     [ 'zhangsan101', '/sfm/file/publish/info', 'GET' ],
        //     [ 'zhangsan101', '/sfm/file/upload', 'POST' ],
        //     [ 'zhangsan101', '/sfm/file/upload2', 'POST' ]
        //   ]       
        // console.log('user[i].useraccount', user[i].useraccount, userPolicy)
        const sendFile = await enforcer.enforce(user[i].useraccount, '/sfm/user/filesend', 'POST')
        const releaseFile = await enforcer.enforce(user[i].useraccount, '/sfm/user/filepublish', 'POST')
        const receiveFile = await enforcer.enforce(user[i].useraccount, '/sfm/user/downloadfile', 'GET')
        const viewFile = await enforcer.enforce(user[i].useraccount, '/sfm/user/recepubfilelist', 'GET')
        if (!sendFile) {
            forbiddenPermission.send_file = true
        }
        if (!releaseFile) {
            forbiddenPermission.release_file = true
        }
        if (!receiveFile) {
            forbiddenPermission.receive_file = true
        }
        if (!viewFile) {
            forbiddenPermission.view_file = true
        }
        //遍历用户策略
        // for (let j = 0; j < userPolicy.length; j++) {
        //     //得到用户策略中v1（路径）
        //     let path = userPolicy[j][1]
        //     //通过路径查询权限表
        //     let permission = await selectOnePermissionByPath(path)

        //     //将permission表的permission字段push到数组中
        //     forbiddenPermission.push(permission[0].permission)

        //     console.log("禁止权限数组", forbiddenPermission)
        // }

        //拼接结构体
        json = {
            "id": user[i].id,
            "username": user[i].username,
            "useraccount": user[i].useraccount,
            "departmentid": user[i].departmentid,
            "departname": user[i]['userdepart.departname'],
            "org_id": user[i]['userdepart.fatherdepart.id'],
            "org_name": user[i]['userdepart.fatherdepart.departname'],
            "usertype": user[i].usertype,
            "userstatus": user[i].userstatus,
            "publishlevel": user[i].publishlevel,
            "userconfidentiality": user[i].userconfidentiality,
            "userorder": user[i].userorder,
            "userip": user[i].userip,
            "userspace": user[i].userspace,
            "usertotalspace": user[i].usertotalspace,
            "forbidden_permission": forbiddenPermission
        }
        data.push(json)
    }

    ctx.body = {
        count: user.length,
        data: {
            rows: data,
            total: data.length
        },
        statusCode: 200,
    }

}



const forbiddenOnePermission = async function (ctx) {
    //const e = await casbin.newEnforcer("./rbac_model.conf", "./rbac_policy.csv")
    const enforcer = await Enforcer.getEnforcer()
    // const enforcer = await casbin.newEnforcer(modelPath, new CasbinRpcAdapter())
    // tarcker会将链上的casbin_rule表拉到sqlite中
    // 从sqlite中加载策略
    // 在适配器util/adapter.js中重写了loadPolicy方法
    // await enforcer.loadPolicy()

    const { useraccount, permission_type } = ctx.request.body

    if (useraccount == null || permission_type == null) {
        ctx.body = {
            message: '前端参数未获取到',
            statusCode: 200,
        }
    }
    // //查询权限表信息
    // const permission = await getOnePermission(permission_type)
    // if (permission == null) {
    //     ctx.body = {
    //         message: '未查询到对应权限',
    //         statusCode: 200,
    //     }
    // }
    const map = {
        send_file: { path: '/sfm/user/filesend', method: 'POST' },
        release_file: { path: '/sfm/user/filepublish', method: 'POST' },
        receive_file: { path: '/sfm/user/downloadfile', method: 'GET' },
        view_file: { path: '/sfm/user/recepubfilelist', method: 'GET' }
    }
    const added = await enforcer.addPolicy(useraccount, map[permission_type].path, map[permission_type].method, 'deny')
    const p = await enforcer.getPolicy()
    console.log(p)

    ctx.body = {
        data: '禁止权限成功',
        statusCode: 200,
    }

}


const permitOnePermission = async function (ctx) {
    //const e = await casbin.newEnforcer("./rbac_model.conf", "./rbac_policy.csv")
    const enforcer = await Enforcer.getEnforcer()
    // const enforcer = await casbin.newEnforcer(modelPath, new CasbinRpcAdapter())
    // tarcker会将链上的casbin_rule表拉到sqlite中
    // 从sqlite中加载策略
    // 在适配器util/adapter.js中重写了loadPolicy方法
    // await enforcer.loadPolicy()

    const { useraccount, permission_type } = ctx.request.body
    console.log(useraccount, permission_type)
    if (useraccount == null || permission_type == null) {
        ctx.body = {
            message: '前端参数未获取到',
            statusCode: 200,
        }
    }
    //查询权限表信息
    // const permission = await getOnePermission(permission_type)
    // if (permission == null) {
    //     ctx.body = {
    //         message: '未查询到对应权限',
    //         statusCode: 200,
    //     }
    // }
    const map = {
        send_file: { path: '/sfm/user/filesend', method: 'POST' },
        release_file: { path: '/sfm/user/filepublish', method: 'POST' },
        receive_file: { path: '/sfm/user/downloadfile', method: 'GET' },
        view_file: { path: '/sfm/user/recepubfilelist', method: 'GET' }
    }
    const removed = await enforcer.removePolicy(useraccount, map[permission_type].path, map[permission_type].method, 'deny')

    const p = await enforcer.getPolicy()
    console.log(p)
    ctx.body = {
        data: '分配权限成功',
        statusCode: 200,
    }

}

module.exports = {
    updatePassword,
    getUsersByConditionPage,
    getAllDepartment,
    getSyslogList,
    getGlobalConfig,
    updateGlobalConfig,
    resetUserPassword,
    getAllExceptionUsers,
    removeExceptionUser,
    updateUsersInfo,
    exportSysLog,
    getDepartmentFileSetting,
    userFileSendSetting,
    allocateDepartAdmin,
    deleteDepartAdmin,
    adminPublishLevelSetting,
    adminIPList,
    updateAdminIP,
    departmentFileSetting,
    getPartPermissionPage,
    forbiddenOnePermission,
    permitOnePermission
}
