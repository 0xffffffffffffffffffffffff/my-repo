const {
    insertPubData
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

//let sendrecordid = []

async function findUserID(publishrecord,i,userid) {
    let user_id
    //user[]存的是用户的id,是int类型;而MySQL中的user_id是字符串类型
    for (let j = 0; j < userid.length; j++) {
        let str = `${userid[j]}`
        if (str == publishrecord[i].user_id) {
            user_id = j
            return user_id

        }
    }

}

async function findFileID(publishrecord,i,fileid) {
    let file_id
    //fileid[]存的是文件的id,是int类型;而MySQL中的file_id是字符串类型
    for (let j = 0; j < fileid.length; j++) {
        let str = `${fileid[j]}`
        if (str == publishrecord[i].file_id) {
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

    if(oldstatus == '已发布'){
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

async function addPublishRecord(s6, userid, fileid, departid){
    let publishrecord = await runSQL(s6)
    let cnt =0 
    
    for (let i=0; i < publishrecord.length; i++){

        // //如果发送记录表的file_id,publish_department_id,user_id字段为空，则不迁移这条数据
        // if (publishrecord[i].file_id == ''||publishrecord[i].publish_department_id == ''||publishrecord[i].user_id == ''){
        //     continue
        // }
        
        //id链上自增，可以随便赋值
        //id不能赋固定值,如果两条靠近的数据一摸一样会报重复交易的错误
        let id = cnt++
        if(cnt == 10000){
            cnt = 0 
        }
        let file_id = await findFileID(publishrecord,i,fileid)
        let user_id = await findUserID(publishrecord,i,userid)
        let publishdate = publishrecord[i].publish_date
        let pub_dep_tid = await findDepartID(publishrecord[i].publish_department_id,departid)
        let pubdeptid = `${pub_dep_tid}`
        let validtime = publishrecord[i].validity_period
        let enddate = publishrecord[i].end_date
        let arr = await getStatusAndFileapproval(publishrecord[i].status,publishrecord[i].file_approval)
        let status = arr[0]
        let fileapproval = arr[1]
        //let status = publishrecord[i].status
        //let fileapproval = publishrecord[i].file_approval
        let detail = publishrecord[i].detail
        let approveresult = publishrecord[i].approve_result
        let comments = publishrecord[i].comments
        let approvehis = publishrecord[i].approve_his
        let approver = publishrecord[i].approver
        let subapprover = publishrecord[i].sub_approver  
        let maxclass = publishrecord[i].max_classification 
        if (maxclass == null){
            maxclass = ''
        }
        let cat = `${publishrecord[i].created_at}`
        let uat = `${publishrecord[i].updated_at}`
        let dat = `${publishrecord[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }

        let pubuserid = []
        let abstract = []

        await insertPubData(id, file_id, user_id, publishdate, pubdeptid, validtime, enddate, status, detail, approveresult, comments, approvehis, approver, subapprover, fileapproval, maxclass, cat, uat, dat, pubuserid, abstract)

        //sendrecordid.push(file[i].id)
        
    }

    
}

module.exports = {
    addPublishRecord
}