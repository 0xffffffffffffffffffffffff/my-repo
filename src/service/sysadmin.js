/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable no-return-await */
/* eslint-disable func-names */
/* eslint-disable max-len */
const User = require('../models/user')
const Department = require('../models/department')
const rpc = require('../rpc/rpc')
var sleep = require('sleep')
const { getConfig } = require('../util/config')

const {
    getTimeInfo
} = require('../util/time')



const updateUserPassword = async function (useraccount, userpassword, newpassword) {

    //1.获取全局配置（暂缺全局配置表）

    //2.全局配置验证（新密码不小于PwdLen）

    //3.原密码错误
    let user = await User.findOne({ where: { useraccount} })
    if(user.userpassword != userpassword ){
        console.log("原密码输入错误")
        return "原密码输入错误"
    }
    // User.findOne({ where: { useraccount } }).then((user) => user.update({
    //     userpassword : newpassword
    // }))
    rpc.updateUserData(id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt)
}

const addUser = async function (username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    //1.判断用户是否存在
    let user = await User.findOne({ where: { useraccount} })
    if(user != null ){
        //console.log("用户账号已存在")
        return "创建用户失败，用户账号已存在"
    }
    //2.用户账号为身份证，必须为15位或者18位
    if(useraccount.length != 15 && useraccount.length != 18){
        //console.log("账号位数不对")
        return "用户账号输入错误，必须为身份证"
    }
    //3.部门名不能为空
    if (departmentid == "" || departmentid == null){
        //console.log("部门不能为空")
        return "部门不能为空"
    }
    //4.密码为空时设置默认密码
    if (userpassword == "" || userpassword == null){
        userpassword = "1234567890"
    }



    //读取配置文件，获取usertotalspace字段
    const config = getConfig()
    
    //设置需要添加的各字段
    let id = Number(random(11, {letters: false}))
    let uuid = id
    let loginfailures = 1
    let uppasstime = await getTimeInfo()
    let usertotalspace = theJson.usertotalspace
    let userspace = usertotalspace
    //let CreatedAt = util.GetNowTime()
	let usertype = "普通用户"
    let userstatus = ""
    let publishlevel = ""
    let cat = ""
    let uat = ""
    let dat = ""
    let roles = ""
    let salt = ""


    //添加用户
    //userstatus,publishlevel字段不需要传
    // await User.create({
    //     id,
    //     uuid,
    //     username,
    //     useraccount,
    //     userpassword,
    //     userorder,
    //     departmentid,
    //     userconfidentiality,
    //     userip,
    //     loginfailures,
    //     uppasstime,
    //     usertotalspace,
    //     userspace,
    //     usertype
    // })
    await rpc.insertUserData(id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt)

    //todo
    //密码加密（项目功能完成后再做）

    //todo
    //添加用户类型(角色表暂缺)


    //判断是否超时
    for (let i = 0; i < 10; i++) {
        if (User.findOne({ where: { id } }).length != 0) {
            console.log("成功创建用户")
            return true
        }
        //sleep.msleep(100)
    }
    return "创建用户超时"
}


const updateUser = async function (id, username, useraccount, userorder, userconfidentiality, userip, departmentid) {
    let uat = await getTimeInfo()
    // User.findOne({ where: { id } }).then((user) => user.update({
    //     username, 
    //     useraccount, 
    //     userorder, 
    //     userconfidentiality, 
    //     userip, 
    //     departmentid,
    //     uat
    // }))
    rpc.updateUserData(id, "",username,useraccount,"",departmentid,"","",userconfidentiality,-1,userorder,userip,-1,-1,-1,"","",uat,"","","")
}

//删除用户（仅更新deletedat字段）
const deleteUser = async function (id) {
    let dat = await getTimeInfo()
    // User.findOne({ where: { id } }).then((user) => user.update({
    //     dat
    // }))
    rpc.updateUserData(id, "","","","",-1,"","","",-1,-1,"",-1,-1,-1,"","","",dat,"","")
}


//删除部门（仅更新deletedat字段）
const deleteDepartmentInfo = async function (id) {
    //查询子部门是否存在
    let childdepartment = await Department.findOne({ where: {fatherid: id} })
     //若存在，则不可删除
     if(childdepartment != null ){
         console.log("子部门存在，不可删除")
         return false
     }else{
          //若不存在，则查询部门下是否有用户
         let user = await User.findOne({ where: {departmentid: id} })
         //若存在用户则不可删除
         if(user != null){
             console.log("该部门下存在用户，不可删除")
             return false
         }
     }
    
    //一级部门不可删除
    let department = await Department.findOne({ where: {id} })
    if(department.departlevel == 1){
        console.log("1级部门不可删除")
        return false
    }


    let dat = await getTimeInfo()
    let uat = dat
    // Department.findOne({ where: { id } }).then((department) => department.update({
    //     dat
    // }))
    rpc.updateDeptData(id, -1,-1,"","",-1,"","",uat,dat,"","","","")
}


const addDepartInfo = async function (fatherid, departname, departlevel, departorder, departdesc) {

 
    //设置需要添加的各字段
    let cat = await getTimeInfo()
    let uat = await getTimeInfo()
    let dat = ""
    let id = Number(random(11, {letters: false}))
    let usersendfile = "open"
    let userviewfile = "open"
    let orgid = ""
    let usersww = ""
    let department = ""


    //添加部门
    // await Department.create({
    //     id,
    //     fatherid, 
    //     departname, 
    //     departlevel, 
    //     departorder, 
    //     departdesc,
    //     cat,
    //     uat,
    //     dat,
    //     usersendfile,
    //     userviewfile
    // })
    await rpc.insertDeptData(id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department)
    

    //判断是否超时
    let i=0
    for (i = 0; i < 10; i++) {
        if (Department.findOne({ where: { id } }).length != 0) {
            console.log("成功创建部门")
            return true
        }
        //sleep.msleep(100)
    }
    return "创建部门超时"
}

const updateDepartInfo = async function (id, departname, departorder, departdesc) {
    let uat = await getTimeInfo()
    console.log("更新日期",uat)
    let fatherid = -1
    let departlevel = -1
    let orgid = ""
    let cat = ""
    let dat = ""
    let usersendfile = ""
    let userviewfile = ""
    let usersww = ""
    let department = ""

    //更新部门信息
    // Department.findOne({ where: { id } }).then((user) => user.update({
    //     departname, 
    //     departorder, 
    //     departdesc,
    //     uat
    // }))
    await rpc.updateDeptData(id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department)
}


module.exports = {
    addUser,
    updateUser,
    deleteUser,
    addDepartInfo,
    updateDepartInfo,
    deleteDepartmentInfo,
    updateUserPassword

}
