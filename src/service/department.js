const Department = require('../models/department')
const { Sequelize, DataTypes } = require('sequelize')
const {
    getTimeInfo
} = require('../util/time')
const rpc = require('../rpc/rpc')
const {info} = require("../util/log4js");


const getDepartAll = async function () {
    const { Op } = Sequelize
    return await Department.findAll({where: { [Op.or]:[{dat : ""},{dat: null}] }})
}
const getDepartmentIdByDepartmentName = async function (departname) {
    const department = await Department.findOne({ where: { departname:departname } })
    info(department)
    return department.getDataValue("id")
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

//此id为部门id
const getDepartmentByID = async function (id) {
    const department = await Department.findOne({ where: { id } })
    return department
}


const updateDepartmentFileSetting = async function (departmentid, usersendfile, userviewfile) {

    console.log('updatedepartment', departmentid, usersendfile, userviewfile)
    if (usersendfile == null) {
        usersendfile = ''
    }
    if (userviewfile == null) {
        userviewfile = ''
    }   
    const { Op } = Sequelize
    //查询部门是否存在
    let depart = await Department.findOne({ where: { id : departmentid, [Op.or]: [{ dat: null }, { dat: '' }]} })
    if (depart == null){
        return "部门不存在"
    }

    let uat = await getTimeInfo()

    //部门等级为3时，只需要更新选中部门即可
    //部门等级为1时，更新所有部门
    //部门等级为2时，先更新选中部门，再更新子部门
    if (depart.departlevel == 3) {
        // id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
        await rpc.updateDeptData(depart.id, -1, -1, "", "", -1, "", "", uat, "", usersendfile, userviewfile, "", "")
        return "成功"

    } else if (depart.departlevel == 1) {
        const Op = Sequelize
        let alldepart = await Department.findAll({ where: { [Op.or]:[{dat: null},{dat: ''}] } })
        for (let i = 0; i < alldepart.length; i++) {    
            // id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
            await rpc.updateDeptData(alldepart[i].id, -1, -1, "", "", -1, "", "", uat, "", usersendfile, userviewfile, "", "")
        }
        return "成功"

    } else {
        // id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
        await rpc.updateDeptData(depart.id, -1, -1, "", "", -1, "", "", uat, "", usersendfile, userviewfile, "", "")

        let childdepart = await Department.findAll({ where: { fatherid: departmentid, [Op.or]: [{ dat: null }, { dat: '' }] } })
        for (let j = 0; j < childdepart.length; j++) {
            // id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
            await rpc.updateDeptData(childdepart[j].id, -1, -1, "", "", -1, "", "", uat, "", usersendfile, userviewfile, "", "")
        }

        return "成功"

    }   
    
}

module.exports = {
    getDepartAll,
    getDepartmentIdByDepartmentName,
    getDepartmentIdAndFatherDepartmentID,
    getDepartmentNameByDepartmentId,
    getDepartmentByID,
    updateDepartmentFileSetting
}
