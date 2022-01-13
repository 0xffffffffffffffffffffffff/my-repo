const { getFileIdByFileName } = require('../service/file')
const { getUserIdByAccount } = require('../service/user')

const random = require('string-random')

const PublishRecord = require('../models/publishrecord')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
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

module.exports = {
    getPublishRecordAll,
    addFilePublishRecord,
}