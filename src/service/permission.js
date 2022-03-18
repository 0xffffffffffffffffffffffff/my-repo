
const Permission = require('../models/permission')
//const { Sequelize} = require('sequelize')

const selectOnePermissionByPath = async function (path) {
    const result = await Permission.findAll({where:{path}})
    return result
}



module.exports = {
    selectOnePermissionByPath
}