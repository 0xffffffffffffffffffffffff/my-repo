/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable no-return-await */
/* eslint-disable func-names */
/* eslint-disable max-len */
const bcrypt = require('bcryptjs')
const User = require('../models/user')
const Department = require('../models/department')
const rpc = require('../rpc/rpc')
//var sleep = require('sleep')
const {getYamlConfig} = require('../util/config')
const {
    getTimeInfo
} = require('../util/time')
const Config = require('../models/config')
const {Sequelize} = require('sequelize')
const {getDepartmentByID} = require("./department");
const {info} = require("../util/log4js");
const {Op} = Sequelize


const addUser = async function (username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    //1.判断用户是否存在
    let user = await User.findOne({where: {useraccount, [Op.or]: [{dat: null}, {dat: ''}]}})
    if (user != null) {
        //console.log("用户账号已存在")
        return "创建用户失败，用户账号已存在"
    }
    //2.用户账号为身份证，必须为15位或者18位
    if (useraccount.length != 15 && useraccount.length != 18) {
        //console.log("账号位数不对")
        return "用户账号输入错误，必须为身份证"
    }
    //3.部门名不能为空(===表示数据类型也必须相同)
    if (departmentid === "" || userpassword === null) {
        //console.log("部门不能为空")
        return "部门不能为空"
    }
    //4.密码为空时设置默认密码
    if (userpassword == "" || userpassword == null) {
        userpassword = "1234567890"
    }

    //5.全局配置验证（新密码不小于PwdLen）
    let globalConfig = await Config.findOne({where: {id: 0}})

    if (globalConfig.pwdlen > userpassword.length) {
        console.log("密码长度过短")
        return "密码长度过短"

    }

    //6.用户密集不能为空
    if (userconfidentiality == "" || userconfidentiality == null) {
        return "用户密集不能为空"
    }

    //读取配置文件，获取usertotalspace字段
    const config = getYamlConfig()

    //设置需要添加的各字段
    //let id = Number(random(11, { letters: false }))
    let id = -1
    let uuid = id
    let loginfailures = 0
    let uppasstime = await getTimeInfo()
    let usertotalspace = config.usertotalspace
    let userspace = usertotalspace
    let time = await getTimeInfo()
    let usertype = "普通用户"
    let userstatus = ""
    let publishlevel = 0
    let cat = time
    let uat = time
    let dat = ""
    let pubkey = ""
    let roles = "user"


    //添加用户
    //userstatus,publishlevel字段不需要传
    salt = bcrypt.genSaltSync(10)
    const password = bcrypt.hashSync(userpassword, salt)
    await rpc.insertUserData(id, uuid, username, useraccount, password, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey)


    //判断是否超时
    for (let i = 0; i < 10; i++) {
        if (User.findOne({where: {id}}).length != 0) {
            console.log("成功创建用户")
            return true
        }
        sleep.msleep(100)
    }
    return true
}


const updateUser = async function (id, username, useraccount, userorder, userconfidentiality, userip, departmentid) {
    if (username == '') {
        return '用户名不能为空'
    }
    if (!(useraccount.length === 15 || useraccount.length === 18)) {
        return '用户账户只能是15位或18位'
    }
    let uat = await getTimeInfo()
    rpc.updateUserData(id, "", username, useraccount, "", departmentid, "", "", userconfidentiality, -1, userorder, userip, -1, -1, -1, "", "", uat, "", "", "")
    return true
}

//删除用户（仅更新deletedat字段）
const deleteUser = async function (id) {
    let dat = await getTimeInfo()
    rpc.updateUserData(id, "", "", "", "", -1, "", "", "", -1, -1, "", -1, -1, -1, "", "", "", dat, "", "", "", "")
}


//删除部门（仅更新deletedat字段）
const deleteDepartmentInfo = async function (id) {
    //查询子部门是否存在
    let childdepartment = await Department.findOne({where: {fatherid: id, [Op.or]: [{dat: null}, {dat: ''}]}})
    //若存在，则不可删除
    if (childdepartment != null) {
        console.log("子部门存在，不可删除")
        return false
    } else {
        //若不存在，则查询部门下是否有用户
        let user = await User.findOne({where: {departmentid: id, [Op.or]: [{dat: null}, {dat: ''}]}})
        //若存在用户则不可删除
        if (user != null) {
            console.log("该部门下存在用户，不可删除")
            return false
        }
    }

    //一级部门不可删除
    let department = await Department.findOne({where: {id, [Op.or]: [{dat: null}, {dat: ''}]}})
    if (department.departlevel == 1) {
        console.log("1级部门不可删除")
        return false
    }


    let dat = await getTimeInfo()
    let uat = dat
    await rpc.updateDeptData(id, -1, -1, "", "", -1, "", "", uat, dat, "", "", "", "")
}

const findSameDepart = async function (fatherid, departname) {
    const department = await Department.findOne({where: {fatherid, departname}})
    return department

}

const addDepartInfo = async function (fatherid, departname, departlevel, departorder, departdesc) {

    if (fatherid == -1) {
        return '未选择组织等级'
    }

    if (departname == '' || departname == null) {
        return '部门名不能为空'

    }

    if (fatherid == null) {
        return '未选择2级部门'
    }

    //同一部门下部门名不能相同
    //查询父级id=fatherid,
    const depart = await findSameDepart(fatherid, departname)


    if (depart != null) {
        return '该部门下部门名不能相同'
    }


    //设置需要添加的各字段
    let cat = await getTimeInfo()
    let uat = await getTimeInfo()
    let dat = ""
    //let id = Number(random(11, { letters: false }))
    let id = -1
    let usersendfile = "open"
    let userviewfile = "open"
    let orgid = ""
    let usersww = ""
    let department = ""


    //添加部门
    await rpc.insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)

    //判断是否超时
    let i = 0
    for (i = 0; i < 10; i++) {
        if (Department.findOne({where: {id}}).length != 0) {
            console.log("成功创建部门")
            return true
        }
        //sleep.msleep(100)
    }
    //return "创建部门超时"
    return true
}

const updateDepartInfo = async function (id, departname, departorder, departdesc) {
    info("1111")
    tempdepart = await getDepartmentByID(id)
    // info(tempdepart.fatherid)

    const depart = await findSameDepart(tempdepart.fatherid, departname)

    if (depart != null) {
        return '该部门下部门名不能相同'
    }

    let uat = await getTimeInfo()
    console.log("更新日期", uat)
    let fatherid = -1
    let departlevel = -1
    let orgid = departname
    let cat = ""
    let dat = ""
    let usersendfile = ""
    let userviewfile = ""
    let usersww = ""
    let department = ""

    //更新部门信息
    await rpc.updateDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
    return true
}


module.exports = {
    addUser,
    updateUser,
    deleteUser,
    addDepartInfo,
    updateDepartInfo,
    deleteDepartmentInfo
}
