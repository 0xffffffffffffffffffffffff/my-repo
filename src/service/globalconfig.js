const Config = require('../models/config')
//const { Sequelize} = require('sequelize')

const getAllUserConfig = async function () {
    const result = await Config.findAll()
    return result
}



const updateConfig = async function (id, pwdlen, pwdnum, pwdvp) {
    Config.findOne({ where: { id } }).then((config) => config.update({
        pwdlen, 
        pwdnum, 
        pwdvp
    }))
}


const updateGlobalSendFileSetting = async function (usersf, defaultcu, userrf) {
    let id = 1
    Config.findOne({ where: { id } }).then((config) => config.update({
        usersf, 
        defaultcu, 
        userrf
    }))
}



module.exports = {
    getAllUserConfig,
    updateConfig,
    updateGlobalSendFileSetting
}