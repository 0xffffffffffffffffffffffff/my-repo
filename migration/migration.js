//该文件用于数据库迁移
//将myql里的数据迁移至链上(除syslog表)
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

const {
    addCabinRule
} = require('./casbin')



//查询数据库的语句
let s1 = 'select * from department'
let s2 = `select * from user where user_account != 'sysadmin'and user_account != 'secadmin' and user_account != 'auditor'`
//let s2 = = `select * from user where user_account != 'sysadmin'and user_account != 'secadmin' and user_account != 'auditor' and department_id != ''`
let s3 = `select * from user where user_account = 'sysadmin' or user_account = 'secadmin' or user_account = 'auditor'`
let s4 = 'select * from file'
let s5 = `select * from send_record where user_id != ''`
let s6 =  `select * from publish_record where user_id != '' and publish_department_id != 'org'`
let s7 = 'select * from global_config'
let s8 = 'select * from casbin_rule'


async function main(){
    
    //部门数据迁移
    let departid = await addDepartment(s1)
    //console.log('部门id数组',departid)
    //用户数据迁移
    let userid = await addUser(s2, s3, departid)
    //console.log('用户id数组',userid)
    //文件数据迁移
    let fileid = await addFile(s4, userid)
    //console.log('文件id数组', fileid)
    //发送记录迁移
    await addSendRecord(s5, userid, fileid, departid)
    //发布记录迁移
    await addPublishRecord(s6, userid, fileid, departid)
    //全局配置迁移
    await addGlobalConfig(s7)
    //casbin表迁移
    await addCabinRule(s8)

    //终止数据库连接
    await connectionEnd()
    

}


main()