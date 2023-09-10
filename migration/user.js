var CryptoJS = require("crypto-js");

const {
    insertUserData,
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

const bcrypt = require('bcryptjs')


let userid = []

async function findDepartID(user,i,departid) {
    let departmentid
    //departid[]存的是部门的id,是int类型;而MySQL中的department_id是字符串类型
    for (let j = 0; j < departid.length; j++) {
        let str = `${departid[j]}`
 
        if (str == user[i].department_id) {
            departmentid = j
            return departmentid
            
        }
    }

}

async function aesDecrypt(data) {
    //16进制字符串 转 WordArray对象
    var wordArray = CryptoJS.enc.Hex.parse(data)
    //WordArray对象 转 Base64字符串
    var ciphertext = CryptoJS.enc.Base64.stringify(wordArray)
      
    let key = 'ba372f02c3921f7d7a3d5f06419b3f2dba372f02c3921f7d7a3d5f06419b3f2d'
    let iv = 'ba372f02c3921f7d7a3d5f06419b3f2d'
    key = CryptoJS.enc.Hex.parse(key)
    iv = CryptoJS.enc.Hex.parse(iv)

    // Decrypt
    var bytes = CryptoJS.AES.decrypt(ciphertext, key, {
        iv: iv,
        mode: CryptoJS.mode.CFB,
        padding: CryptoJS.pad.NoPadding
    });
    var originalText = bytes.toString(CryptoJS.enc.Utf8);

    return originalText

}

//先迁移三员数据
async function addAdmin(admin, departid){
    //let user = await runSQL(s2)

    for (let i=0; i < admin.length; i++){

        //id可能要重新生成
        let id = -1 //todo
        let uuid = i //todo
        let username = admin[i].user_name
        let useraccount = admin[i].user_account
        let userpassword = await aesDecrypt(admin[i].user_password)
        let salt = bcrypt.genSaltSync(10)
        let password = bcrypt.hashSync(userpassword, salt)
        //let departmentid = await findDepartID(admin,i,departid)
        //三员没有部门id
        let departmentid = -1       
        let usertype = admin[i].user_type
        if (usertype = '领导,管理员'){
            usertype = '管理员,领导'
        }
        let userstatus = admin[i].user_status
        let userconfidentiality = admin[i].user_confidentiality
        let publishlevel = admin[i].publish_level
        let userorder = admin[i].user_order
        let userip = admin[i].user_ip
        let userspace = admin[i].user_space
        let usertotalspace = admin[i].user_total_space
        let loginfailures = admin[i].login_failures
        let uppasstime = admin[i].uppass_time
        let cat = `${admin[i].created_at}`
        let uat = `${admin[i].updated_at}`
        let dat = `${admin[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }
        let roles = `${admin[i].user_account}`
        let pubkey = ''
        let backkey = ''
        let valid = ''

        await insertUserData(id, uuid, username, useraccount, password, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey, backkey, valid)

        userid.push(admin[i].id)
    }


}

async function addOrdinaryUser(user, departid){
    //let user = await runSQL(s2)

    for (let i=0; i < user.length; i++){
        // //如果用户表里的部门id字段为空，则不迁移这条数据
        // if (user[i].department_id == ''){
        //     continue
        // }

        //id可能要重新生成
        let id = -1 //todo
        let uuid = i //todo
        let username = user[i].user_name
        let useraccount = user[i].user_account
        //let userpassword = user[i].user_password
        let userpassword = '1234567890'
        let salt = bcrypt.genSaltSync(10)
        let password = bcrypt.hashSync(userpassword, salt)
        let departmentid = await findDepartID(user,i,departid)
        let usertype = user[i].user_type
        let userstatus = user[i].user_status
        let userconfidentiality = user[i].user_confidentiality
        let publishlevel = user[i].publish_level
        let userorder = user[i].user_order
        let userip = user[i].user_ip
        let userspace = user[i].user_space
        let usertotalspace = user[i].user_total_space
        let loginfailures = user[i].login_failures
        let uppasstime = user[i].uppass_time
        let cat = `${user[i].created_at}`
        let uat = `${user[i].updated_at}`
        let dat = `${user[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }
        let roles = 'user'
        let pubkey = ''
        let backkey = ''
        let valid = ''

        await insertUserData(id, uuid, username, useraccount, password, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey, backkey, valid)

        userid.push(user[i].id)
    }

}

async function addUser(s2, s3, departid){
    let user = await runSQL(s2)
    let admin = await runSQL(s3)
    //先添加三员,因为三员id必须是0,1,2
    await addAdmin(admin, departid)
    //添加普通用户
    await addOrdinaryUser(user, departid)
    console.log('用户id数组',userid)

    return userid
}

module.exports = {
    addUser
}