const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const User = require('../models/user')
const Department = require('../models/department')
const Config = require('../models/config')
const rpc = require('../rpc/rpc')
const bcrypt = require('bcryptjs')


const {
    fileExist
} = require('../util/path')

const {
    getTimeInfo
} = require('../util/time')

const {
    judgeValidIP
} = require('../util/ip')


const fs = require('fs')
const json2xls = require('json2xls')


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

const getUserByAccount = async function (useraccount) {
    const { Op } = Sequelize
    return await User.findOne({ where: { useraccount, [Op.or]: [{ dat: null }, { dat: '' }] } })
}

const getUserByID = async function (id) {
    return await User.findOne({ where: { id } })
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
// user.id->user.account
const getUserAccountById = async function (id) {
    const userres = await User.findOne({ where: { id } })
    return userres.getDataValue('useraccount')
}
// user.account->user.username
const getUsernameByAccount = async function (useraccount) {
    const userres = await User.findOne({ where: { useraccount } })
    return userres.getDataValue('username')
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
    if (userres != null) return 1
    return 0
}

const getUserByCondition = async function (index, size, query) {

    //设置外键User.departmentid->Department.id
    User.hasMany(Department, { foreignKey: 'id', sourceKey: 'departmentid' })

    const { Op } = Sequelize

    const result = await User.findAndCountAll({
        where: {
            [Op.and]: [
                query,
                { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } }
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
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } }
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
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } }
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
        const result = await User.findAndCountAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } },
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

        const result = await User.findAndCountAll({
            where: {
                [Op.and]: [
                    query,
                    { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } }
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

//getAllUserExceptAdmin
const getAllUserExceptAdmin = async function () {

    //设置外键User.departmentid->Department.id
    User.hasMany(Department, { foreignKey: 'id', sourceKey: 'departmentid' })

    const { Op } = Sequelize

    const result = await User.findAll({
        where: {
            [Op.and]: [
                { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } },
                { [Op.or]: [{ dat: "" }, { dat: null }] }
            ]
        },
        include: [{
            model: Department,
            required: true,
            attributes: ['departname']
        }],
        raw: true
    })
    return result

}

const exportExcel = async function (user, date, filePath) {

    const jsonArray = []
    let cnt = 0

    console.log(date)
    user.forEach(function (item) {
        let temp = {
            '序号': cnt++,
            '用户名': item.username,
            '账号': item.useraccount,
            '用户部门': item['depts.departname'],
            '用户类型': item.usertype,
            '用户密集': item.userconfidentiality,
            '排序值': item.userorder,
            '登录IP': item.userip
        }

        jsonArray.push(temp)
    });

    //判断文件夹是否存在，若不存在则创建
    fileExist(filePath)

    let file = json2xls(jsonArray)

    fs.writeFileSync(`${filePath}/${date}用户数据.xlsx`, file, 'binary')


    let info = fs.statSync(`${filePath}/${date}用户数据.xlsx`)
    console.log("文件信息", info)

    let fileSize = info.size
    return fileSize

}

const updateUserPassword = async function (useraccount, userpassword, newpassword, backkey) {
    console.log({useraccount, userpassword, newpassword, backkey})
    //1.获取全局配置(只有一条数据，所以id是1)
    let config = await Config.findOne({ where: { id: 0 } })

    //2.全局配置验证（新密码不小于PwdLen）
    if (config.pwdlen > newpassword.length) {
        console.log("密码长度过短")
        return "密码长度过短"

    }

    //3.原密码错误
    let user = await User.findOne({ where: { useraccount } })
    if (!bcrypt.compareSync(userpassword, user.userpassword)) {
        console.log("原密码输入错误")
        return "原密码输入错误"
    }

    let uppasstime = await getTimeInfo()
    let loginfailures = 1
    const salt = bcrypt.genSaltSync(10)
    const password = bcrypt.hashSync(newpassword, salt)
    await rpc.updateUserData(user.id, "", "", "", password, -1, "", "", "", -1, -1, "", -1, -1, loginfailures, uppasstime, "", "", "", "", "", "", backkey, "")
    return true
}

const resetPassword = async function (useraccount) {

    let userpassword = '1234567890'
    const salt = bcrypt.genSaltSync(10)
    const password = bcrypt.hashSync(userpassword, salt)
    let uppasstime = await getTimeInfo()
    let loginfailures = 1
    let user = await User.findOne({ where: { useraccount } })
    await rpc.updateUserData(user.id, "", "", "", password, -1, "", "", "", -1, -1, "", -1, -1, loginfailures, uppasstime, "", "", "", "", "","")
    return true

}

const getExceptionUsers = async function () {

    //设置外键User.departmentid->Department.id
    User.hasMany(Department, { foreignKey: 'id', sourceKey: 'departmentid' })

    const { Op } = Sequelize

    const result = await User.findAll({
        where: {
            [Op.and]: [
                { [Op.not]: { [Op.or]: [{ useraccount: 'sysadmin' }, { useraccount: 'secadmin' }, { useraccount: 'auditor' }] } },
                { [Op.or]: [{ dat: "" }, { dat: null }] },
                { userstatus: "异常" }
            ]
        },
        include: [{
            model: Department,
            required: true,
            attributes: ['departname']
        }],
        raw: true
    })
    return result

}


const removeException = async function (useraccount) {

    let userstatus = "在线"
    let loginfailures = 1
    let user = await User.findOne({ where: { useraccount } })
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", userstatus, "", -1, -1, "", -1, -1, loginfailures, "", "", "", "", "", "","")
    return true
}


const updateUserSpace = async function (useraccount, usertotalspace) {
    let user = await User.findOne({ where: { useraccount } })
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, "", -1, usertotalspace, -1, "", "", "", "", "", "","")
    return true
}

const checkUserSpace = async function (useraccount, fileSize) {
    fileSize = Number(fileSize)
    let user = await User.findOne({ where: { useraccount } })
    let userSpace = Number(user.userspace) 
    let userTotalspace = Number(user.usertotalspace)
    console.log('检查用户空间', useraccount, fileSize, userSpace, userTotalspace)
    if (userTotalspace < fileSize + userSpace) {
        return false
    }
    return true
}

const reduceUserSpace = async function (useraccount, fileSize) {
    let user = await User.findOne({ where: { useraccount } })
    let newUserSpace = Number(user.userspace) - Number(fileSize)
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, "", newUserSpace, -1, -1, "", "", "", "", "", "","")
    return true
}

const recoverUserSpace = async function (useraccount, fileSize) {
    let user = await User.findOne({ where: { useraccount } })
    let newUserSpace = Number(user.userspace) + Number(fileSize)
    console.log('恢复空间', useraccount, fileSize, user.userspace, newUserSpace)
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, "", newUserSpace, -1, -1, "", "", "", "", "", "","")
    return true
}

const updateUserIP = async function (useraccount, userip) {
    const { Op } = Sequelize

    let user = await User.findOne({ where: { useraccount, [Op.or]: [{ dat: null }, { dat: '' }] } })
    if (user == null) {
        return "用户不存在"
    }
    let uat = await getTimeInfo()
    // id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, userip, -1, -1, -1, "", "", uat, "", "", "","")
    return true
}

const updateUserStatus = async function (useraccount, userstatus) {
    const { Op } = Sequelize

    let user = await User.findOne({ where: { useraccount, [Op.or]: [{ dat: null }, { dat: '' }] } })
    if (user == null) {
        return "用户不存在"
    }
    let uat = await getTimeInfo()
    // id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", userstatus, "", -1, -1, "", -1, -1, -1, "", "", uat, "", "", "","")
    return true
}

const updateUserLoginFailure = async function (useraccount, loginfailures) {
    const { Op } = Sequelize

    let user = await User.findOne({ where: { useraccount, [Op.or]: [{ dat: null }, { dat: '' }] } })
    if (user == null) {
        return "用户不存在"
    }

    let uat = await getTimeInfo()
    // id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, "", -1, -1, loginfailures, "", "", uat, "", "", "","")
    return true
    // let user = await User.findOne({ where: { useraccount } })
    // console.log('user, user.id', user, user.id)
    // await rpc.updateUserData(user.id,"","","","",-1,"","","",-1,-1,"",-1,usertotalspace,-1,"","","","","","")
}


const updateDepartAdmin = async function (useraccount, departmentid, user_type) {

    //查询用户
    let user = await User.findOne({ where: { useraccount } })
    if (user == null) {
        return "未查询到用户"
    }

    // 如果是管理员，设置默认发布等级3；不是管理员。发布等级不变
    if (user_type == "管理员") {
        publishlevel = 3
    } else {
        publishlevel = user.publishlevel
    }

    //分割用户类型（管理员和领导）
    let str = user.usertype
    var arr = str.toString().split(",")

    // 查看使用户是此职位已经被赋予
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == user_type) {
            return `此用户已经是${user_type}不可重复设置`
        }
    }
    let usertype = ""
    // 原来为普通用户，分配职位
    if (arr.length == 1 && arr[0] == "普通用户") {
        usertype = user_type
    }

    // 有职位，且不是普通用户，拼接此职位,
    if (arr[0] != "普通用户") {
        usertype = "管理员,领导"
    }

    let uat = await getTimeInfo()
    await rpc.updateUserData(user.id, "", "", "", "", -1, usertype, "", "", publishlevel, -1, "", -1, -1, -1, "", "", uat, "", "", "","")
    return "成功"


}



const deleteDepartAdminOrLeader = async function (useraccount, departmentid, user_type) {

    //查询用户
    let user = await User.findOne({ where: { useraccount } })
    if (user == null) {
        return "未查询到用户"
    }

    // 如果是管理员，删除发布等级；不是管理员。发布等级不变
    if (user_type == "管理员") {
        publishlevel = 0
    } else {
        publishlevel = user.publishlevel
    }

    let adminorleader = user.usertype.indexOf(`${user_type}`) != -1
    if (adminorleader == false) {
        return `用户不是${user_type}`
    }

    //分割用户类型（管理员和领导）
    let str = user.usertype
    var arr = str.toString().split(",")

    let usertype = ""
    // 此用户只有一个职位，赋值为普通用户
    if (arr.length == 1) {
        usertype = "普通用户"
    } else {
        //职位不止一个，usertype = "管理员,领导"
        if (user_type == "管理员") {
            usertype = "领导"
        } else {
            usertype = "管理员"
        }
    }

    let uat = await getTimeInfo()
    await rpc.updateUserData(user.id, "", "", "", "", -1, usertype, "", "", publishlevel, -1, "", -1, -1, -1, "", "", uat, "", "", "","")
    return "成功"
}


const publicLevelSetting = async function (useraccount, publishlevel) {

    //查询用户是否存在
    let user = await User.findOne({ where: { useraccount } })
    if (user == null) {
        return "用户不存在"
    }

    let admin = user.usertype.indexOf(`${user.usertype}`) != -1
    if (admin == false) {
        return "此用户不是管理员"
    }

    let uat = await getTimeInfo()
    //更新用户
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", publishlevel, -1, "", -1, -1, -1, "", "", uat, "", "", "","")
    return "成功"

}


const getAdminIP = async function () {

    const { Op } = Sequelize

    let sysadmin = await User.findOne({
        where:
        {
            useraccount: "sysadmin",
            [Op.or]: [{ dat: null }, { dat: '' }]
        }
    })
    let sysadmin_ip = sysadmin.userip == null ? "" : sysadmin.userip

    let secadmin = await User.findOne({
        where:
        {
            useraccount: "secadmin",
            [Op.or]: [{ dat: null }, { dat: '' }]
        }
    })
    let secadmin_ip = secadmin.userip == null ? "" : secadmin.userip

    let auditor = await User.findOne({
        where:
        {
            useraccount: "auditor",
            [Op.or]: [{ dat: null }, { dat: '' }]
        }
    })
    let auditor_ip = auditor.userip == null ? "" : auditor.userip

    let result = {
        sys_admin: sysadmin_ip,
        sec_admin: secadmin_ip,
        auditor: auditor_ip
    }
    return result

}


const updateIP = async function (useraccount, userip) {
    //判断IP地址是否合法
    if (userip != "" && judgeValidIP(userip) == false) {
        return "IP地址不合法"
    }
    const { Op } = Sequelize
    //查询用户是否存在
    let user = await User.findOne({ where: { useraccount, [Op.or]: [{ dat: null }, { dat: '' }] } })
    if (user == null) {
        return "用户不存在"
    }
    let uat = await getTimeInfo()
    // id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt
    await rpc.updateUserData(user.id,"","","","",-1,"","","",-1,-1,userip,-1,-1,-1,"","",uat,"","","")
    return "成功"
}

const deleteUser = async function (userid) {
    let dat = await getTimeInfo()
    let uat=dat
    await rpc.updateUserData(userid, "", "", "", "", -1, "", "", "", -1, -1, "", -1, -1, -1, "", "", uat, dat ,"", "","","")
    
}

const updateKey = async function (useraccount, publickey, backkey) {
    let user = await User.findOne({ where: { useraccount } })
    console.log('ssssssss', {publickey, backkey})
    await rpc.updateUserData(user.id, "", "", "", "", -1, "", "", "", -1, -1, "", -1, -1, -1, "", "", "", "", "", "", publickey, backkey, "")
    return true
}

// user.id->user.pubkey
const getUserPubkeyById = async function (id) {
    const userres = await User.findOne({ where: { id } })
    return userres.getDataValue('pubkey')
}
const getPublicKeyByUserAccount = async function (useraccount) {
    const userres = await User.findOne({ where: { useraccount } })
    return userres.getDataValue('pubkey')
}



const getUserKeyByDepartmentID = async function (id) {
    const { Op } = Sequelize
    const result = await User.findAll({
        where: {
            departmentid: {[Op.or]: id}
        }
    })
    
    return result
}

const judgeAdmin = async function (useraccount) {
    const { Op } = Sequelize
    const result = await User.findAll({
        where: {
            useraccount: useraccount,
            usertype:{[Op.like]: '%' +"管理员" + '%'}
        }
    })
    if (result == null) {
        return false
    }else{
        return true
    }
}

const getLeaderInfo = async function (departmentid, usertype) {
    const { Op } = Sequelize
    const result = await User.findAll({
        where: {
            departmentid,
            usertype:{[Op.like]: '%' +"领导" + '%'}
        }
    })
    return result
}

module.exports = {
    getUsernameByAccount,
    getUserIdByAccount,
    getUserByID,
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    getUserDepartmentIdByAccount,
    judgeWhetherUserisLeader,
    getUserByCondition,
    getUserDepartmentIdById,
    getUserInfoByConditionPage,
    getAllUserExceptAdmin,
    exportExcel,
    updateUserPassword,
    resetPassword,
    getExceptionUsers,
    removeException,
    updateUserSpace,
    updateDepartAdmin,
    deleteDepartAdminOrLeader,
    publicLevelSetting,
    getAdminIP,
    updateIP,
    getUserByAccount,
    getUserAccountById,
    updateUserIP,
    updateUserStatus,
    updateUserLoginFailure,
    deleteUser,
    updateKey,
    getUserPubkeyById,
    getPublicKeyByUserAccount,
    checkUserSpace,
    reduceUserSpace,
    recoverUserSpace,
    getUserKeyByDepartmentID,
    judgeAdmin,
    getLeaderInfo
}
