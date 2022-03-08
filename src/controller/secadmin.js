const {
    updateUserPassword,
} = require('../service/secamdin')

const {
    getUserInfoByConditionPage
} = require('../service/user')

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
    const { departname, username, usertype, userconfidentiality } = ctx.request.body
    console.log(username, usertype)
    
    const { Op } = Sequelize

    let query = []
      
    if (username != null) {
        query.push({
            username:  {[Op.like]:`%${username}%`}
        })
    }
    if (usertype != null) {
        query.push({
            usertype:  {[Op.like]:`%${usertype}%`}
        })
    }
    if (usertype != null) {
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

module.exports = {
    updatePassword,
    getUsersByConditionPage
}
