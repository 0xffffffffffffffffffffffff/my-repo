/* eslint-disable no-console */
/* eslint-disable func-names */
/* eslint-disable no-unused-vars */
const {
    addUser,
    updateUser,
    deleteUser,
} = require('../service/sysadmin')

const {
    getDepartAll,
} = require('../service/department')

const {
    getUserByCondition,
} = require('../service/user')

const { Sequelize } = require('sequelize')


// 添加用户
const addUserInfo = async function (ctx) {
    const { body } = ctx.request
    const {
        id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip,
    } = ctx.request.body
    const u = await addUser(1, '0000001', 'zhangsan01', '0000001', '1234567890', 2, 'yuangong', '2', 'jimi', 2, 2, '192.168.168.168', 200, 2000, 20, '12', '1572237674282', '2', '2', '2', 'salt1')
    

    if (u === "创建用户超时") {
        ctx.body = {
            data: "创建用户超时",
            statusCode: 500,
        }
    } else {
        ctx.body = {
            data: "创建用户成功",
            statusCode: 200,
        }
    }
}

// 更新用户
const updateUsersInfo = async function (ctx) {
    const { body } = ctx.request
    const {
        id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip,
    } = ctx.request.body
    const u = await updateUser(id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip)
    console.log(u)
}

// 删除用户
const DeleteUserInfo = async function (ctx) {
    try {
        const { body } = ctx.request
        const { id } = ctx.request.body
        const u = await deleteUser(id)
        ctx.body = '删除成功'
    } catch (err) {
        ctx.body = '删除失败'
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

//获取所有部门信息(以列表形式返回)  //添加用户页面和编辑用户的选择所在部门会用到这个函数
const getDepartmentList = async function (ctx) {
    let res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    //console.log(struct)
    let output = []
    //遍历所有部门加入到output数组中
    for (let i = 0; i < len; i++) {       
            output.push(struct[i])
    }
    ctx.body = {
        data: output,
        statusCode: 200,
    }
}


//获取一级部门 //添加部门时，父级机构一栏时显示
const getTopDepartmentInfo = async function (ctx) {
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
    console.log("一级部门列表",output)

    ctx.body = {
        data: output,
        statusCode: 200,
    }
}


//获取二级部门 //添加部门时，当机构等级选择为3级时，父级机构一栏会显示二级部门
const getDepartment = async function (ctx) {
    let res = await getDepartAll()
    let len = res.length
    let struct = JSON.parse(JSON.stringify(res))
    //console.log(struct)
    let output = []
    //找到一级部门
    for (let i = 0; i < len; i++) {
        if ( struct[i].departlevel === 2) {
            output.push(struct[i])
        }
    }
    
    ctx.body = {
        data: output,
        statusCode: 200,
    }
}

//多条件查询用户
const getUsersByConditionPage = async function (ctx) {
    //const { userid } = ctx.state
    const { index, size } = ctx.params
    const { username, useraccount} = ctx.request.body

    const { Op } = Sequelize

    
    let query = []
    
    if (username != null && username != "") {
        query.push({
            username:  {[Op.like]:`%${username}%`}
        })
    }
    if (useraccount != null && useraccount != "") {
        query.push({
            useraccount:  {[Op.like]:`%${useraccount}%`}
        })
    }

    const info = await getUserByCondition(index, size, query)
    ctx.body = {
        count: info.length,
        data: info,
        statusCode: 200,
    }

}

module.exports = {
    addUserInfo,
    updateUsersInfo,
    DeleteUserInfo,
    getAllDepartment,
    getTopDepartmentInfo,
    getDepartment,
    getUsersByConditionPage,
    getDepartmentList
}
