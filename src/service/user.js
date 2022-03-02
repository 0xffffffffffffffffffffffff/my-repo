const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const User = require('../models/user')
const Department = require('../models/department')

const getUserAll = async function () {
    return await User.findAll()
}

const getUser = async function (useraccount, userpassword) {
    return await User.findOne({ where: { useraccount, userpassword } })
}

const getUserInfo = async function (query) {
    return await User.findOne({ where: query })
}

const getUserInfoByCondition = async function (index, size, query) {
    const result = await User.findAll({
        where: query,
        offset: (index - 1) * size,
        limit: size,
    })
    // console.log(result)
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

const judgeWhetherUserisLeader = async function (useraccount) {
    const { Op } = Sequelize
    const userres = await User.findOne({ 
        where: { useraccount :useraccount,
                 usertype :{
                        // 模糊查询
                        [Op.like]:'%' +'领导' + '%'
                      }
        } 
    })
    console.log(userres)
    if (userres!=null)return 1
    return 0
}


module.exports = {
    getUserAll,
    getUser,
    getUserIdByAccount,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    getUserDepartmentIdByAccount,
    judgeWhetherUserisLeader
}
