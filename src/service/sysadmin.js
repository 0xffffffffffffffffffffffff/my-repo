/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable no-return-await */
/* eslint-disable func-names */
/* eslint-disable max-len */
const User = require('../models/user')
const rpc = require('../rpc/rpc')
var sleep = require('sleep');
const {
    getTimeInfo
} = require('../util/time')


const addUser = async function (username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    //1.查询账号，判断用户是否存在
    let user = await User.findOne({ where: { useraccount, userpassword } })
    if(user.id != null ){
        ctx.body = "用户账号已存在"
        return "创建用户失败，用户账号已存在"
    }
    //2.用户账号为身份证，必须为15位或者18位
    if(useraccount.length != 15 && useraccount.length != 18){
        ctx.body = "用户账号输入错误，必须为身份证"
        return "用户账号输入错误，必须为身份证"
    }
    //3.部门名不能为空
    if (departmentid == "" || departmentid == null){
        ctx.body = "部门不能为空"
        return "部门不能为空"
    }
    //4.密码为空时设置默认密码
    if (userpassword == "" || userpassword == null){
        userpassword = "1234567890"
    }


    //读取配置文件，获取usertotalspace字段
    nativeObject = YAML.load('config.yaml')
    jsonstr = JSON.stringify(nativeObject)
    theJson = JSON.parse(jsonstr, null)
    
    //设置需要添加的各字段
    let id = Number(random(11, {letters: false}))
    let uuid = id
    let loginfailures = 1
    let uppasstime = getTimeInfo();
    let usertotalspace = theJson.usertotalspace
    let userspace = usertotalspace
    //let CreatedAt = util.GetNowTime()
	let usertype = "普通用户"
    //添加用户
    //userstatus,publishlevel字段不需要传
    await rpc.insertUserData(id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt)

    //todo
    //密码加密（项目功能完成后再做）

    //todo
    //添加用户类型(角色表暂缺)
    let i=0
    for(i=0;i<10;i++){
        if(User.findOne({where:{id}}).length!=0){
            return "成功创建用户"
        }
        sleep.msleep(100)
    }
    return "创建用户超时"
}

const updateUser = async function (id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    User.findOne({ where: { id } }).then((user) => user.update({
        id,
        username,
        useraccount,
        userpassword,
        userorder,
        departmentid,
        userconfidentiality,
        userip,

    }))
}

const deleteUser = async function (id) {
    return await User.destroy({ where: { id } }).then((result) => {
        console.log('delete success')
    }).catch((err) => {
        console.log(`delete data err: ${err}`)
    })
}

module.exports = {
    addUser,
    updateUser,
    deleteUser,
}
