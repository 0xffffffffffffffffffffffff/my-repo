const random = require('string-random')
const User = require('../models/user')
const Department = require('../models/department')
const File = require('../models/file')
const Publishrecord = require('../models/publishrecord')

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

const getFileIdByFileName = async function (filename) {
    const fileres = await File.findOne({ where: { filename } })
    return fileres.getDataValue('id')
}

const addFilePublishRecord = async function (useraccount, fileList, departmentId) {
    // 密级填充
    let maxcls = '0'
    let status = '0'
    for (let i = 0; i < fileList.length; i++) {
        let temp
        if (fileList[i].classification === '普通商密') {
            temp = 1
        } else if (fileList[i].classification === '核心商密') {
            temp = 2
        } else {
            temp = 0
        }
        if (temp > maxcls) {
            maxcls = temp
        }
    }
    let fileapproval = 0
    if (maxcls > 0) {
        fileapproval = '1'
        status = '1'
    }

    const userid = getUserIdByAccount(useraccount)
    let cnt = 1
    for (let i = 0; i < fileList.length; i++) {
        console.log(fileList[i].filename)
        const fileid = await getFileIdByFileName(fileList[i].filename)
        console.log(fileid)
        for (let j = 0; j < departmentId.length; j++) {
            await Publishrecord.create({
                id: random(11, { letters: false }),
                userid,
                fileid,
                publishdepartmentid: departmentId[j],
                status,
                maxclassification: maxcls,
                fileapproval,
            })
            cnt += 1
        }
    }
    // 需要改为链上的添加，id通过雪花id生成
    return '添加记录成功'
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
    getUserInfo,
    getUserInfoByCondition,
    getPublishPermission,
    addFilePublishRecord,
}

