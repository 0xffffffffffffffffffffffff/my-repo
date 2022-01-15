const SendRecord = require('../models/sendrecord')
// const random = require('string-random')
// const { Sequelize, DataTypes } = require('sequelize')
// const { getFileIdByFileName } = require('./file')
// const { getUserIdByAccount } = require('./user')
// const SendRecord = require('../models/sendrecord')
// const File = require('../models/file')
// const Department = require('../models/department')

// id, fileid, userid, senddate, detail

const getSendRecordAll = async function () {
    return await SendRecord.findAll()
}

// const addFileSendRecord = async function (useraccount, fileList, departmentId) {
//     // 密级填充
//     let maxcls = '0'
//     let status = '0'
//     for (let i = 0; i < fileList.length; i++) {
//         let temp
//         if (fileList[i].classification === '普通商密') {
//             temp = '1'
//         } else if (fileList[i].classification === '核心商密') {
//             temp = '2'
//         } else {
//             temp = '0'
//         }
//         if (temp > maxcls) {
//             maxcls = temp
//         }
//     }
//     let fileapproval = '0'
//     if (maxcls > '0') {
//         fileapproval = '1'
//         status = '1'
//     }

//     const userid = getUserIdByAccount(useraccount)
//     let cnt = 1
//     for (let i = 0; i < fileList.length; i++) {
//         console.log(fileList[i].filename)
//         const fileid = await getFileIdByFileName(fileList[i].filename)
//         console.log(fileid)
//         for (let j = 0; j < departmentId.length; j++) {
//             await SendRecord.create({
//                 id: random(11, { letters: false }),
//                 userid,
//                 fileid,
//                 senddepartmentid: departmentId[j],
//                 status,
//                 maxclassification: maxcls,
//                 fileapproval,
//             })
//             cnt += 1
//         }
//     }
//     // 需要改为链上的添加，id通过雪花id生成
//     return '添加记录成功'
// }

// const getWaitSendFileList = async function (useraccount, index, size) {
//     const userid = await getUserIdByAccount(useraccount)
//     SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
//     SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
//     const result = await SendRecord.findAndCountAll({
//         where: { userid, status: 1 }, // 查询条件：status为1为待审批
//         include: [{ // 链接File与Department
//             model: File,
//             required: false,
//         }, {
//             model: Department,
//             required: false,
//         }],
//         offset: (index - 1) * size, // 设置分页
//         limit: size,
//     })
//     return result
// }
// const getSendFileList = async function (useraccount, index, size) {
//     const userid = await getUserIdByAccount(useraccount)
//     SendRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键SendRecord.fileid->File.id
//     SendRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'senddepartmentid' })// 设置外键SendRecord.departmentid->Department.id
//     const { Op } = Sequelize
//     const result = await SendRecord.findAndCountAll({
//         where: {
//             [Op.and]: [{ userid }, { [Op.not]: { [Op.and]: [{ status: 1 }, { fileapproval: 1 }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
//         },
//         include: [{
//             model: File,
//             required: false,
//         }, {
//             model: Department,
//             required: false,
//         }],
//         offset: (index - 1) * size,
//         limit: size,
//     })
//     return result
// }

module.exports = {
    getSendRecordAll,
}
