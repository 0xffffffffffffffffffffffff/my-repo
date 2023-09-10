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

        if (str == file[i].user_id) {
            user_id = j
            return user_id
        
        }
    }

}

async function addFile(s4, userid){
    let file = await runSQL(s4)
    let cnt = 0
    for (let i=0; i < file.length; i++){
        // //如果文件表里的user_id字段为空，则不迁移这条数据
        // if (file[i].user_id == ''){
        //     continue
        // }
        let id = cnt++
        if(cnt == 10000){
            cnt = 0 
        }
        let cat = `${file[i].created_at}`
        let uat = `${file[i].updated_at}`
        let dat = `${file[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }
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
        
        let elements = ''
        let count = -1
        let filekey = ''
        let iv = ''

        await insertFileData(id, cat, uat, dat, ipfshash, user_id, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count, filekey, iv)

        fileid.push(file[i].id)
        
    }

    return fileid
    
}

module.exports = {
    addFile
}