const {
    updateUserPassword,
} = require('../service/secamdin')

const {
    getUserInfoByConditionPage
} = require('../service/user')

const {
    getDepartAll,
} = require('../service/department')

const { Sequelize } = require('sequelize')

const updatePassword = async function (ctx) {
    const { useraccount, newpassword } = ctx.request.body
    const u = await updateUserPassword(useraccount, newpassword)
    console.log(u)
    if (u != null) {
        ctx.body = 'update succeed.\n'
    } else {
        ctx.body = 'update failed.\n'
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
            username:  {[Op.like]:`%${username}%`}
        })
    }
    if (useraccount != null && useraccount != "") {
        query.push({
            useraccount:  {[Op.like]:`%${useraccount}%`}
        })
    }
    if (usertype != null && usertype != "") {
        query.push({
            usertype:  {[Op.like]:`%${usertype}%`}
        })
    }
    if (userconfidentiality != null && userconfidentiality != "") {
        query.push({
            userconfidentiality:  userconfidentiality
        })
    }


    
    const info = await getUserInfoByConditionPage(index, size, query, departname)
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

module.exports = {
    updatePassword,
    getUsersByConditionPage,
    getAllDepartment
}
