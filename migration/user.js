const {
    insertUserData,
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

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

async function addUser(s2, departid){
    let user = await runSQL(s2)

    for (let i=0; i < user.length; i++){

        //id可能要重新生成
        let id = -1 //todo
        let uuid = i //todo
        console.log('用户名:',user[i].user_name)
        let username = user[i].user_name
        let useraccount = user[i].user_account
        let userpassword = user[i].user_password
        let departmentid = await findDepartID(user,i,departid)
        
        
        //let departmentid = user[i].department_id //todo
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
        let roles = ''
        let salt = ''

        await insertUserData(id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt)

        userid.push(user[i].id)
    }


    return userid
}

module.exports = {
    addUser
}