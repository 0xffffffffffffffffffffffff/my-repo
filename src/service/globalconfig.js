const Config = require('../models/config')
const { loadConfig } = require('../util/config')
//const { Sequelize} = require('sequelize')

const GetAllUserConfig = async function () {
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



module.exports = {
    GetAllUserConfig,
    updateConfig
}