
const Permission = require('../models/permission')
//const { Sequelize} = require('sequelize')

const selectOnePermissionByPath = async function (path) {
    const result = await Permission.findAll({where:{path}})
    return result
}


const getOnePermission = async function (permission) {
    const result = await Permission.findOne({ where: { permission } })
    return result
}

module.exports = {
    selectOnePermissionByPath,
    getOnePermission
}