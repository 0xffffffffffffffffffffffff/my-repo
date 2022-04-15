const {
    insertSendData
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

//let sendrecordid = []

async function findUserID(sendrecord,i,userid) {
    let user_id
    //user[]存的是用户的id,是int类型;而MySQL中的user_id是字符串类型
    for (let j = 0; j < userid.length; j++) {
        let str = `${userid[j]}`
        //console.log('str:',str)
        //console.log('user[i].department_id',user[i].department_id)
        if (str == sendrecord[i].user_id) {
            user_id = j
            console.log('查找的用户id', user_id)
            return user_id
            //break
        }
    }

}

async function findFileID(sendrecord,i,fileid) {
    let file_id
    //fileid[]存的是文件的id,是int类型;而MySQL中的file_id是字符串类型
    for (let j = 0; j < fileid.length; j++) {
        let str = `${fileid[j]}`
        //console.log('str:',str)
        //console.log('user[i].department_id',user[i].department_id)
        if (str == sendrecord[i].file_id) {
            file_id = j
            console.log('查找的部门id', file_id)
            return file_id
            //break
        }
    }

}

async function findDepartID(department_id,departid) {
    console.log('wy11111111')
    let departmentid
    //departid[]存的是部门的id,是int类型;而MySQL中的department_id是字符串类型
    for (let j = 0; j < departid.length; j++) {
        console.log('bbbbbbbb')
        let str = `${departid[j]}`
        console.log('ccccccc',str)
        console.log('ddddddd',department_id)
        if (str == department_id) {
            console.log('wy3333333')
            departmentid = j
            console.log('查找到用户的部门id', departmentid)
            return departmentid
            //break
        }
    }

}

async function addSendRecord(s4, userid, fileid, departid){
    let sendrecord = await runSQL(s4)
    let cnt =0 
    
    for (let i=0; i < sendrecord.length; i++){
        
        //id链上自增,随便赋值
        let id = cnt++
        if(cnt == 10000){
            cnt = 0 
        }
        let file_id = await findFileID(sendrecord,i,fileid)
        let user_id = await findUserID(sendrecord,i,userid)
        let senddate = sendrecord[i].send_date
        let validtime = sendrecord[i].validity_period
        let enddate = sendrecord[i].end_date
        let receiver = sendrecord[i].receiver_account
        let status = sendrecord[i].status
        let detail = sendrecord[i].detail
        let approvehis = sendrecord[i].approve_his
        let comments = sendrecord[i].comments
        let approver = sendrecord[i].approver
        let subapprover = sendrecord[i].sub_approver
        let fileapproval = sendrecord[i].file_approval
        let maxclass = sendrecord[i].max_classification 
        let cat = `${sendrecord[i].created_at}`
        let uat = `${sendrecord[i].updated_at}`
        let dat = `${sendrecord[i].deleted_at}`

        let sql = `select department_id from user where id = '${sendrecord[i].user_id}'`
        let deptid = await runSQL(sql)
        let senddeptid = await findDepartID(deptid[0].department_id,departid)
        
        

        await insertSendData(id, file_id, user_id, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid)

        //sendrecordid.push(file[i].id)
        
    }

    //return sendrecordid
    
}

module.exports = {
    addSendRecord
}