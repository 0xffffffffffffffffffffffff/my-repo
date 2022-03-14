const rpc = require('../rpc/rpc')
const SysLog = require('../models/syslog')
const random = require('string-random')
const util =require('../util/time')
const { getUsernameByAccount } = require('./user')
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

module.exports = {
    getSysLogAll,
    insertSysLog,
    getSysLogListPage,
}
