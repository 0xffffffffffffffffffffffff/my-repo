//该文件用于数据库迁移
//将myql里的数据迁移至链上
//运行方式: node migration.js

const {
    connectionEnd
} = require('./readmysql')

const {
    addDepartment
} = require('./department')

const {
    addUser
} = require('./user')

const {
    addFile
} = require('./file')

const {
    addSendRecord
} = require('./sendrecord')

const {
    addPublishRecord
} = require('./publishrecord')

const {
    addGlobalConfig
} = require('./config')





//查询数据库的语句
let s1 = 'select * from department'
let s2 = 'select * from user'
let s3 = 'select * from file'
let s4 = 'select * from send_record'
let s5 = 'select * from publish_record'
let s6 = 'select * from global_config'


async function main(){
    
    //部门数据迁移
    let departid = await addDepartment(s1)
    console.log('部门id数组',departid)
    //用户数据迁移
    let userid = await addUser(s2, departid)
    console.log('用户id数组',userid)
    //文件数据迁移
    let fileid = await addFile(s3, userid)
    console.log('文件id数组', fileid)
    //发送记录迁移
    await addSendRecord(s4, userid, fileid, departid)
    //发布记录迁移
    await addPublishRecord(s5, userid, fileid, departid)
    //全局配置迁移
    await addGlobalConfig(s6)

    //终止数据库连接
    await connectionEnd()
    

}


main()