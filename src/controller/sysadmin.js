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


// 添加用户
const addUserInfo = async function (ctx) {
    const { body } = ctx.request
    const {
        id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip,
    } = ctx.request.body
    const u = await addUser(1, '0000001', 'zhangsan01', '0000001', '1234567890', 2, 'yuangong', '2', 'jimi', 2, 2, '192.168.168.168', 200, 2000, 20, '12', '1572237674282', '2', '2', '2', 'salt1')
    console.log(u)

    if (u != null) {
        ctx.body = '添加用户成功'
    } else {
        ctx.body = '添加用户失败'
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

//获取所有部门信息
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

module.exports = {
    addUserInfo,
    updateUsersInfo,
    DeleteUserInfo,
    getAllDepartment,
}
