const Department = require('../models/department')

const getDepartAll = async function () {
    return await Department.findAll()
}
const getDepartmentIdByDepartmentName = async function (departmentName) {
    const department = await Department.findOne({ where: { departmentName } })
    return department.getDataValue('id')
}

module.exports = {
    getDepartAll,
    getDepartmentIdByDepartmentName,
}
