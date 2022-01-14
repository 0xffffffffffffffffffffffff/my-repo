const random = require('string-random')
const User = require('../models/user')
const Department = require('../models/department')

const getUserAll = async function () {
    return await User.findAll()
}

const getUser = async function (useraccount, userpassword) {
    return await User.findOne({ where: { useraccount, userpassword } })
}

const getUserInfo = async function (useraccount) {
    return await User.findOne({ where: { useraccount } })
}

const getUserInfoByCondition = async function (searchindex, searchsize, type, message) {
    let result
    if (type === 0) {
        result = await User.findAndCountAll({
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }
    if (type === 1) {
        result = await User.findAndCountAll({
            where: { username: message },
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }
    if (type === 2) {
        result = await User.findAndCountAll({
            where: { departmentid: message },
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }
    if (type === 3) {
        result = await User.findAndCountAll({
            where: { useraccount: message },
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }
    return result
}

// 获取发布权限，若有该部门发布权限则返回1否则为0
const getPublishPermission = async function (useraccount, id) {
    const userres = await User.findOne({ where: { useraccount } })
    const publishlevel = userres.getDataValue('publishlevel')
    const departres = await Department.findOne({ where: { id } })
    const departmentlevel = departres.getDataValue('departlevel')
    if (publishlevel <= departmentlevel) return 1// 值较小者为更高权限
    return 0
}
// user.account->user.id
const getUserIdByAccount = async function (useraccount) {
    const userres = await User.findOne({ where: { useraccount } })
    return userres.getDataValue('id')
}

// user.account->user.departmentid
const getUserDepartmentIdByAccount = async function (useraccount) {
    const userres = await User.findOne({ where: { useraccount } })
    return userres.getDataValue('departmentid')
}
module.exports = {
    getUserAll,
    getUser,
    getUserIdByAccount,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    getUserDepartmentIdByAccount,
}
