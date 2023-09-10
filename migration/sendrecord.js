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
        
        if (str == sendrecord[i].user_id) {
            user_id = j
            
            return user_id
            
        }
    }

}

async function findFileID(sendrecord,i,fileid) {
    let file_id
    //fileid[]存的是文件的id,是int类型;而MySQL中的file_id是字符串类型
    for (let j = 0; j < fileid.length; j++) {
        let str = `${fileid[j]}`
        
        if (str == sendrecord[i].file_id) {
            file_id = j
           
            return file_id
            
        }
    }

}

async function findDepartID(department_id,departid) {

    let departmentid
    //departid[]存的是部门的id,是int类型;而MySQL中的department_id是字符串类型
    for (let j = 0; j < departid.length; j++) {
        
        let str = `${departid[j]}`

        if (str == department_id) {

            departmentid = j
          
            return departmentid
            
        }
    }

}

async function getStatusAndFileapproval(oldstatus,fileapproval) {
    let status = ''
    let  file_approval = ''

    if(oldstatus == '已发送'){
        status = '0'
        file_approval = '0'
    }else if(oldstatus == '等待审核'){
        status = '1'
        file_approval = '1'
    }else if(oldstatus == '已过期'|| status == '审核未通过'){
        status = '3'
        file_approval = '1'
    }else{
        status = oldstatus
        file_approval = fileapproval
    }

    return [status,file_approval]


}

async function insertData(sendrecord,account,fileid,userid,deptid) {
    

    var array = account.split(";")
    for(let j = 0;j <= array.length;j++){
        let id = cnt++
        if(cnt == 10000){
            cnt = 0 
        }
        let file_id = fileid
        let user_id = userid
        let senddate = sendrecord.send_date
        let validtime = sendrecord.validity_period
        let enddate = sendrecord.end_date
        let receiver = array[j]
        let arr = await getStatusAndFileapproval(sendrecord.status,sendrecord.file_approval)
        let status = arr[0]
        let fileapproval = arr[1]
        //let status = sendrecord[i].status
        //let fileapproval = sendrecord[i].file_approval    
        let detail = sendrecord.detail
        let approvehis = sendrecord.approve_his
        let comments = sendrecord.comments
        let approver = sendrecord.approver
        let subapprover = sendrecord.sub_approver        
        let maxclass = sendrecord.max_classification 
        let cat = `${sendrecord.created_at}`
        let uat = `${sendrecord.updated_at}`
        let dat = `${sendrecord.deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }
       
        let senddeptid = deptid

        let filekey = ''
        let pubkey = ''
        let approvers = []
        let abstract = []
        await insertSendData(id, file_id, user_id, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid, filekey, pubkey, approvers, abstract)

    }


}

async function addSendRecord(s5, userid, fileid, departid){
    let sendrecord = await runSQL(s5)
    let cnt =0 
    
    for (let i=0; i < sendrecord.length; i++){
        // //如果发送记录表的file_id,receiver_account,user_id字段为空，则不迁移这条数据
        // if (sendrecord[i].file_id == ''||sendrecord[i].receiver_account == ''||sendrecord[i].user_id == ''){
        //     continue
        // }
        
        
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
        
        let arr = await getStatusAndFileapproval(sendrecord[i].status,sendrecord[i].file_approval)
        let status = arr[0]
        let fileapproval = arr[1]
        //let status = sendrecord[i].status
        //let fileapproval = sendrecord[i].file_approval    
        let detail = sendrecord[i].detail
        let approvehis = sendrecord[i].approve_his
        let comments = sendrecord[i].comments
        let approver = sendrecord[i].approver
        let subapprover = sendrecord[i].sub_approver        
        let maxclass = sendrecord[i].max_classification 
        let cat = `${sendrecord[i].created_at}`
        let uat = `${sendrecord[i].updated_at}`
        let dat = `${sendrecord[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }

        let sql = `select department_id from user where id = '${sendrecord[i].user_id}'`
        let deptid = await runSQL(sql)
        let senddeptid = await findDepartID(deptid[0].department_id,departid)

        let filekey = ''
        let pubkey = ''
        let receiver = sendrecord[i].receiver_account
        // if(receiver.indexOf(';')==-1){
        //     await insertData(sendrecord[i],receiver,file_id,user_id,senddeptid)
        //     continue
        // }

               

        await insertSendData(id, file_id, user_id, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid, filekey, pubkey)

        //sendrecordid.push(file[i].id)
        
    }

    //return sendrecordid
    
}

module.exports = {
    addSendRecord
}