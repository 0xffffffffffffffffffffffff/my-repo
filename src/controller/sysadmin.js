/* eslint-disable no-console */
/* eslint-disable func-names */
/* eslint-disable no-unused-vars */
const {
    addUser,
    updateUser,
    deleteUser,
} = require('../service/sysadmin')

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

module.exports = {
    addUserInfo,
    updateUsersInfo,
    DeleteUserInfo,
}
