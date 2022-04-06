const Config = require('../models/config')
const { updateConfigData } = require('../rpc/rpc')
//const { Sequelize} = require('sequelize')

const getAllUserConfig = async function () {
    const result = await Config.findAll()
    return result
}



const updateConfig = async function (id, pwdlen, pwdnum, pwdvp) {
    // id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal
    await updateConfigData(1, pwdlen, pwdnum, pwdvp, "", "", "", "", -1, "", "", -1, -1)
    return "成功"
}


const updateGlobalSendFileSetting = async function (usersf, defaultcu, userrf) {
    let id = 1
    // id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal
    await updateConfigData(1, -1, -1, -1, "", usersf, defaultcu, userrf, -1, "", "", -1, -1)
}



module.exports = {
    getAllUserConfig,
    updateConfig,
    updateGlobalSendFileSetting
}