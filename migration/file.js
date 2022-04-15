const {
    insertFileData
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

let fileid = []

async function findUserID(file,i,userid) {
    let user_id
    //user[]存的是用户的id,是int类型;而MySQL中的user_id是字符串类型
    for (let j = 0; j < userid.length; j++) {
        let str = `${userid[j]}`
        //console.log('str:',str)
        //console.log('user[i].department_id',user[i].department_id)
        if (str == file[i].user_id) {
            user_id = j
            console.log('查找到用户的部门id', user_id)
            return user_id
            //break
        }
    }

}

async function addFile(s3, userid){
    let file = await runSQL(s3)
    let cnt = 0
    for (let i=0; i < file.length; i++){
        
        //id链上自增,随便赋值
        //id链上自增,随便赋值
        let id = cnt++
        if(cnt == 10000){
            cnt = 0 
        }
        let cat = `${file[i].created_at}`
        let uat = `${file[i].updated_at}`
        let dat = `${file[i].deleted_at}`
        let ipfshash = file[i].ip_fs_hash
        let user_id = await findUserID(file,i,userid)
        let filename = file[i].file_name
        let size = file[i].size
        let type = file[i].type
        let uploaddate = file[i].upload_date
        let classification = file[i].classification
        let version = file[i].version
        let sendrecords = ''
        let publishrecords = ''
        let filefrom
        if (file[i].file_from == null){
            filefrom = 'null'
        }else{
            filefrom = file[i].file_from
        }
        
        console.log('fffffffffffff',filefrom)
        let elements = ''
        let count = -1

        await insertFileData(id, cat, uat, dat, ipfshash, user_id, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count)

        fileid.push(file[i].id)
        
    }

    return fileid
    
}

module.exports = {
    addFile
}