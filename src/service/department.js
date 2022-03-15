const Department = require('../models/department')

const getDepartAll = async function () {
    return await Department.findAll()
}
const getDepartmentIdByDepartmentName = async function (departmentName) {
    const department = await Department.findOne({ where: { departmentName } })
    return department.getDataValue('id')
}
const getDepartmentIdAndFatherDepartmentID = async function (departmentid) {
    let res = await Department.findOne({ where: { id:departmentid } })
    let result=[]
    result.push(Number(departmentid))
    let fartherid = res.getDataValue('fatherid')
    //递归父部门收到的文件
    while(fartherid!=0){
        result.push(fartherid)
        res = await Department.findOne({ where: { id:fartherid } })
        fartherid = res.getDataValue('fatherid')
    }
    return result
}
const getDepartmentNameByDepartmentId = async function (id) {
    const department = await Department.findOne({ where: { id } })
    return department.getDataValue('departname')
}

const getDepartmentByID = async function (id) {
    const department = await Department.findOne({ where: { id } })
    return department
}

module.exports = {
    getDepartAll,
    getDepartmentIdByDepartmentName,
    getDepartmentIdAndFatherDepartmentID,
    getDepartmentNameByDepartmentId,
    getDepartmentByID
}
