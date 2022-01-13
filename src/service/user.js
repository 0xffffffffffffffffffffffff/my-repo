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

const getUserInfoByCondition = async function (searchIndex, searchSize, type, message) {
    let result
    if (type === 0) {
        result = await User.findAndCountAll({
            offset: (searchIndex - 1) * searchSize,
            limit: searchSize,
        })
    }
    if (type === 1) {
        result = await User.findAndCountAll({
            where: { username: message },
            offset: (searchIndex - 1) * searchSize,
            limit: searchSize,
        })
    }
    if (type === 2) {
        result = await User.findAndCountAll({
            where: { departmentid: message },
            offset: (searchIndex - 1) * searchSize,
            limit: searchSize,
        })
    }
    if (type === 3) {
        result = await User.findAndCountAll({
            where: { useraccount: message },
            offset: (searchIndex - 1) * searchSize,
            limit: searchSize,
        })
    }
    return result
}

const getUserIdByAccount = async function (useraccount) {
    const userres = await User.findOne({ where: { useraccount } })
    return userres.getDataValue('id')
}

const getPublishPermission = async function (useraccount, id) {
    const userres = await User.findOne({ where: { useraccount } })
    const publishlevel = userres.getDataValue('publishlevel')
    const departres = await Department.findOne({ where: { id } })
    const departmentlevel = departres.getDataValue('departlevel')
    if (publishlevel <= departmentlevel) return 1
    return 0
}

module.exports = {
    getUserAll,
    getUser,
    getUserIdByAccount,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    addFilePublishRecord,
}
