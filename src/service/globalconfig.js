const Config = require('../models/config')
const { updateConfigData } = require('../rpc/rpc')
//const { Sequelize} = require('sequelize')

const getAllGlobalConfig = async function () {
    const result = await Config.findAll()
    return result
}



const updateConfig = async function (pwdlen, pwdnum, pwdvp) {
    let id = 0
    // id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal
    await updateConfigData(id, pwdlen, pwdnum, pwdvp, "", "", "", "", -1, "", "", -1, -1)
    return "成功"
}


const updateGlobalSendFileSetting = async function (usersf, defaultcu, userrf) {
    let id = 0
    usersf = usersf != null ? usersf : ""
    defaultcu = defaultcu != null ? defaultcu : ""
    userrf = userrf != null ? userrf : ""
    // id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal
    await updateConfigData(id, -1, -1, -1, "", usersf, defaultcu, userrf, -1, "", "", -1, -1)
}



module.exports = {
    getAllGlobalConfig,
    updateConfig,
    updateGlobalSendFileSetting
}