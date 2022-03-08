const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const User = require('../models/user')
const Department = require('../models/department')

//const { Op } = Sequelize

const getUserAll = async function () {
    return await User.findAll()
}

const getUser = async function (useraccount, userpassword) {
    return await User.findOne({ where: { useraccount, userpassword } })
}

const getUserInfo = async function (query) {
    return await User.findOne({ where: query })
}

// const getUserInfoByCondition = async function (index, size, query) {
//     const result = await User.findAll({
//         where: query,
//         offset: (index - 1) * size,
//         limit: size,
//     })
//     // console.log(result)
//     return result
// }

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

// user.id->user.departmentid
const getUserDepartmentIdById = async function (id) {
    const userres = await User.findOne({ where: { id } })
    return userres.getDataValue('departmentid')
}
const judgeWhetherUserisLeader = async function (useraccount) {
    const { Op } = Sequelize
    const userres = await User.findOne({
        where: {
            useraccount: useraccount,
            usertype: {
                // 模糊查询
                [Op.like]: '%' + '领导' + '%'
            }
        }
    })
    console.log(userres)
    if (userres != null) return 1
    return 0
}

const getUserByCondition = async function (index, size, query) {

    //设置外键User.departmentid->Department.id
    User.hasMany(Department, { foreignKey: 'id', sourceKey: 'departmentid' })

    const { Op } = Sequelize

    const result = await User.findAll({
        where: {
            [Op.and]: [
                query,
                { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }] } }
            ]
        },
        include: [{
            model: Department,
            required: true,
            attributes: ['departname']
        }],
        offset: (index - 1) * size,
        limit: size,
        raw: true
    })
    return result

}

//sysadmin下的多条件查询用户
//比user端的多条件查询用户多传了departname，因为departname无法在user中模糊查询，故重新写如下函数
const getUserInfoByCondition = async function (index, size, query, departname) {
    //设置外键User.departmentid->Department.id
    User.hasMany(Department, { foreignKey: 'id', sourceKey: 'departmentid' })

    const { Op } = Sequelize
    if (departname != null) {
        const result = await User.findAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }] } }
                ]
            },
            include: [{
                model: Department,
                required: true,
                attributes: ['departname'],
                'where': {
                    //模糊查询
                    departname: { [Sequelize.Op.like]: `%${departname}%` }
                }
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    } else {
        const result = await User.findAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }] } }
                ]
            },
            include: [{
                model: Department,
                required: true,
                attributes: ['departname']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }


}

//secadmin下的多条件查询用户
//需要在前端同时获取部门名和机构名（父级部门名），故需要将department表定义自身关联
const getUserInfoByConditionPage = async function (index, size, query, departname) {
    //外键定义在model层（全局）

    const { Op } = Sequelize
    if (departname != null) {
        const result = await User.findAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }] } }
                ]
            }
            ,
            include: [
                {
                    model: Department,
                    include: [{
                        model: Department,
                        as: 'fatherdepart',
                        attributes: ['departname']
                    }],
                    as: 'userdepart',
                    required: true,
                    attributes: ['departname']
                }
            ],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    } else {

        const result = await User.findAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }] } }
                ]
            }
            ,
            include: [
                {
                    model: Department,
                    include: [{
                        model: Department,
                        as: 'fatherdepart',
                        attributes: ['departname']
                    }],
                    as: 'userdepart',
                    required: true,
                    attributes: ['departname']
                }
            ],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }


}


module.exports = {
    getUserAll,
    getUser,
    getUserIdByAccount,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    getUserDepartmentIdByAccount,
    judgeWhetherUserisLeader,
    getUserByCondition,
    getUserDepartmentIdById,
    getUserInfoByConditionPage
}
