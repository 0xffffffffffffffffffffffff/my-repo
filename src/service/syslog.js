const rpc = require('../rpc/rpc')
const SysLog = require('../models/syslog')
const random = require('string-random')
const util =require('../util/time')
const { getUsernameByAccount } = require('./user')
const Config = require('../models/config')


const {
    fileExist
} = require('../util/path')

const {
    getTimeInfo
} = require('../util/time')


const fs = require('fs')
const json2xls = require('json2xls')
const getSysLogAll = async function () {
    return await SysLog.findAll()
}

const insertSysLog = async function (useraccount, username, loginip, act, description, result) {
    let id = Number(random(11, { letters: false }))
    let time = await util.getTimeInfo()
    username = await getUsernameByAccount(useraccount)
    await rpc.insertLogData(id, useraccount, username, loginip, time, act, description, result, time, time, time)
}


const getSysLogListPage = async function (index, size) {
    let result = await SysLog.findAndCountAll({
            offset: (index - 1) * size,
            limit: size,
        })
    
    return result
}


const getAllSysLog = async function () {
    let result = await SysLog.findAll({})
    
    return result
}



const exportLogExcel = async function(user, date, filePath) {

    const jsonArray = []
    let cnt = 0
    
    console.log(date)
    user.forEach(function (item) {
        let temp = {
            '序号': cnt++,
            '账号': item.useraccount,
            '姓名': item.username,
            '登录IP': item.loginip,
            '操作时间': item.acttime,
            '操作': item.act,
            '操作结果': item.result,
            '操作说明': item.description
        }

        jsonArray.push(temp)
    });

    //判断文件夹是否存在，若不存在则创建
    fileExist(filePath)

    let file = json2xls(jsonArray)

    fs.writeFileSync(`${filePath}/日志${date}.xlsx`, file, 'binary')

    
    let info = fs.statSync(`${filePath}/日志${date}.xlsx`)
    

    let fileSize = info.size
    return fileSize

}


module.exports = {
    getSysLogAll,
    insertSysLog,
    getSysLogListPage,
    exportLogExcel,
    getAllSysLog
}
