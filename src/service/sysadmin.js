/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
/* eslint-disable no-return-await */
/* eslint-disable func-names */
/* eslint-disable max-len */
const User = require('../models/user')
const rpc = require('../rpc/rpc')
var sleep = require('sleep');
const addUser = async function (id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt) {
    await rpc.insertUserData(id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt)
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
