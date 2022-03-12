const random = require('string-random')
const { Sequelize, DataTypes } = require('sequelize')
const { getFileIdByFileName } = require('./file')
const { getUserIdByAccount, getUserDepartmentIdByAccount } = require('./user')
const PublishRecord = require('../models/publishrecord')
const File = require('../models/file')
const Department = require('../models/department')
const { query } = require('koa/lib/request')
const User = require('../models/user')
//const sleep = require('sleep');
const { getDepartmentIdAndFatherDepartmentID } = require('./department')
const rpc = require('../rpc/rpc')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
}

const _getClassification = function (classification) {
    if (classification === '普通商密') {
        return 1
    } if (classification === '核心商密') {
        return 2
    }
    return 0
}

const addFilePublishRecord = async function (useraccount, fileList, departmentId) {
    // 密级填充
    let maxcls = 0
    let status = '0'
    let fileapproval = '0'
    for (let i = 0; i < fileList.length; i++) {
        const temp = _getClassification(fileList[i].classification)
        if (temp > maxcls) {
            maxcls = temp
            fileapproval = '1'
            status = '1'
        }
    }

    const userid = await getUserIdByAccount(useraccount)
    var confirm =[]
    for (let i = 0; i < fileList.length; i++) {
        //console.log(fileList[i].filename)
        const fileid = await getFileIdByFileName(fileList[i].filename)
        //console.log(fileid)
        for (let j = 0; j < departmentId.length; j++) {
            let id = Number(random(11, {letters: false}))
            confirm.push(id)
            await rpc.insertPubData(id,fileid,userid,Date.now().toString(),departmentId[j],"","",status,"","","","","","",fileapproval,maxcls,Date.now().toString(),Date.now().toString(),"")
        }
    }
    //console.log(Date.now()+"rpc")
    if(await checkPublishRecord(confirm)){
        return "添加发布记录成功"
    }
    // 需要改为链上的添加，id通过雪花id生成
    return '添加发布记录失败'
}

// const getWaitPublishFileList = async function (useraccount, index, size,query) {
//     const userid = await getUserIdByAccount(useraccount)
//     PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
//     PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
//     query['userid']=userid
//     query['status']='1'
//     const result = await PublishRecord.findAndCountAll({
//         where: query, // 查询条件：status为1为待审批
//         include: [{ // 链接File与Department
//             model: File,
//             required: true,
//             attributes:['filename']
//         }, {
//             model: Department,
//             required: true,
//             attributes:['departname']
//         }],
//         offset: (index - 1) * size, // 设置分页
//         limit: size,
//         raw:true
//     })
//     return result
// }

const getWaitPublishFileList = async function (userid, index, size, query, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    //查询条件
    query['userid'] = userid
    query['status'] = '1'

    //判断文件名是否为空，不为空时进行多条件查询，为空时返回所有等待发布记录
    if (filename != null) {
        const result = await PublishRecord.findAll({
            where: query,
            //subQuery: false,
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],
                'where': {
                    //模糊查询
                    filename: { [Sequelize.Op.like]: `%${filename}%` }
                }
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }],


            offset: (index - 1) * size, // 设置分页
            limit: size,
            raw: true // 不使用嵌套
        })

        return result


    } else {
        const result = await PublishRecord.findAll({
            where: query,
            subQuery: false,
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification']
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }],
            offset: (index - 1) * size, // 设置分页
            limit: size,
            raw: true // 不使用嵌套
        })
        console.log(result)
        return result
    }


}




// const getPublishFileList = async function (useraccount, index, size, query) {
//     const userid = await getUserIdByAccount(useraccount)

//     PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
//     PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
//     const { Op } = Sequelize
//     const result = await PublishRecord.findAndCountAll({
//         where: {
//             [Op.and]: [query, { userid }, query, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
//         },
//         include: [{
//             model: File,
//             required: true,
//             attributes: ['filename']
//         }, {
//             model: Department,
//             required: true,
//             attributes: ['departname']
//         }],
//         offset: (index - 1) * size,
//         limit: size,
//         raw: true
//     })
//     return result
// }

const getPublishFileList = async function (userid, index, size, query, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    const { Op } = Sequelize

    //判断文件名是否为空，不为空时进行多条件查询，为空时返回所有等待发布记录
    if (filename != null) {
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { userid }, query, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
            },
            //subQuery: false,
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],
                'where': {
                    //模糊查询
                    filename: { [Sequelize.Op.like]: `%${filename}%` }
                }
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }],


            offset: (index - 1) * size, // 设置分页
            limit: size,
            raw: true // 不使用嵌套
        })

        return result


    } else {
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { userid }, query, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
            },
            subQuery: false,
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification']
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }],
            offset: (index - 1) * size, // 设置分页
            limit: size,
            raw: true // 不使用嵌套
        })
        console.log(result)
        return result
    }


}

// const getReceAllPublishFileList = async function (useraccount, index, size) {
//     const departmentId = await getUserDepartmentIdByAccount(useraccount)
//     PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
//     PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
//     const { Op } = Sequelize
//     const result = await PublishRecord.findAndCountAll({
//         where: {
//             [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
//         },
//         include: [{
//             model: File,
//             required: true,
//             attributes: ['filename']
//         }, {
//             model: Department,
//             where: {
//                 departlevel: 1, // 部门为全体部门
//             },
//             required: true,
//             attributes: ['departname']
//         }],
//         offset: (index - 1) * size,
//         limit: size,
//         raw: true
//     })
//     return result
// }

const getReceAllPublishFileList = async function (userid, index, size, query, filename) {
    // 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })
    //设置外键PublishRecord.departmentid->Department.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    if (filename != null) {
        const result = await PublishRecord.findAll({
            where: {
                [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],
                'where': {
                    //模糊查询
                    filename: { [Sequelize.Op.like]: `%${filename}%` }
                }
            }, {
                model: Department,
                where: {
                    departlevel: 1, // 部门为全体部门
                },
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    } else {
        const result = await PublishRecord.findAll({
            where: {
                [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] }, // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification']
            }, {
                model: Department,
                where: {
                    departlevel: 1, // 部门为全体部门
                },
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }

}

// const getRecePublishFileList = async function (useraccount, index, size, query) {

//     const departmentId = await getUserDepartmentIdByAccount(useraccount)
//     PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
//     PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
//     const { Op } = Sequelize
//     const result = await PublishRecord.findAndCountAll({
//         where: {
//             [Op.and]: [query, { pubdeptid: departmentId }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录 同时为本部门的消息
//         },
//         include: [{
//             model: File,
//             required: true,
//             attributes: ['filename']
//         }, {
//             model: Department,
//             required: true,
//             attributes: ['departname']
//         }],
//         offset: (index - 1) * size,
//         limit: size,
//         raw: true
//     })
//     return result
// }

const getRecePublishFileList = async function (useraccount, index, size, query, filename) {

    const departmentId = await getUserDepartmentIdByAccount(useraccount)
    console.log(departmentId)
    let deptandfartherdept = await getDepartmentIdAndFatherDepartmentID(departmentId)
    console.log("输出部门id",deptandfartherdept)
    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    if (filename != null){
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { pubdeptid: {[Op.in]:deptandfartherdept} }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录 同时为本部门的消息
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],
                'where': {
                    //模糊查询
                    filename: { [Sequelize.Op.like]: `%${filename}%` }
                }
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }else{
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { pubdeptid: {[Op.in]:deptandfartherdept} }, { [Op.not]: { [Op.and]: [{ status: '1' }, { fileapproval: '1' }] } }], // 查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录 同时为本部门的消息
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],                
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }
    
}


const getApprovalPublishFilelist = async function (useraccount, index, size, query, filename) {
    const departmentId = await getUserDepartmentIdByAccount(useraccount)

    PublishRecord.hasMany(File, { foreignKey: 'id', sourceKey: 'fileid' })// 设置外键PublishRecord.fileid->File.id
    PublishRecord.hasMany(Department, { foreignKey: 'id', sourceKey: 'pubdeptid' })// 设置外键PublishRecord.departmentid->Department.id
    //设置外键PublishRecord.userid->User.id
    PublishRecord.hasMany(User, { foreignKey: 'id', sourceKey: 'userid' })
    const { Op } = Sequelize
    if (filename != null){
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { status: '1' }, { [Op.not]: { fileapproval: '0' } }, { pubdeptid: departmentId }], // 查询条件：((status==1)and(fileapproval=!0))待审批
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification'],  
                'where': {
                    //模糊查询
                    filename: { [Sequelize.Op.like]: `%${filename}%` }
                }
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }else{
        const result = await PublishRecord.findAll({
            where: {
                [Op.and]: [query, { status: '1' }, { [Op.not]: { fileapproval: '0' } }, { pubdeptid: departmentId }], // 查询条件：((status==0)and(fileapproval=!0))待审批
            },
            include: [{
                model: File,
                required: true,
                attributes: ['filename', 'size', 'classification']
            }, {
                model: Department,
                required: true,
                attributes: ['departname']
            }, {
                model: User,
                required: true,
                attributes: ['username']
            }],
            offset: (index - 1) * size,
            limit: size,
            raw: true
        })
        return result

    }
    
}

const checkPublishRecord = async function (confirm) {
    
    //console.log(Date.now()+"sql")
    for(let i=0;i<10;i++){
        var flag = 1
        for(let j=0;j<confirm.length;j++){
            if(await PublishRecord.findOne({where:{id:confirm[j]}}).length==0){
                flag=0
            }
        }
        if(flag==1){
            return true
        }
        //sleep.msleep(100)
    }
    return false
}
const approvePublishFile = async function (useraccount,publishrecordid, comments, result) {
    const { Op } = Sequelize
    const fresult = await PublishRecord.findAll({
        where: { id:publishrecordid, status: '1',[Op.not]: { fileapproval: '0'}} // 查询条件：status为1为待审批
    })
    if(fresult.length===0){
        return "审批记录已更新，请刷新页面"
    }
    let time = Date.now().toString()
    if(result==="通过"){
        await rpc.updatePubData(publishrecordid,-1,-1,"",-1,"","","2","审批通过","",comments,"",useraccount+",","","","","",time,"")
    }else{
        await rpc.updatePubData(publishrecordid,-1,-1,"",-1,"","","3","审批不通过","",comments,"",useraccount+",","","","","",time,"")
    }
    for(let i=0;i<10;i++){
        if(await PublishRecord.findAll({where:{id:publishrecordid,uat:time}}).length!=0){
            return "审批完成"
        }
        //sleep.msleep(100)
    }
    return "审批超时"
}
module.exports = {
    getPublishRecordAll,
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList,
    getReceAllPublishFileList,
    getRecePublishFileList,
    getApprovalPublishFilelist,
    checkPublishRecord,
    approvePublishFile
}


