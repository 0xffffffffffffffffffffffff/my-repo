//该文件用于数据库迁移
//将myql里的数据迁移至链上
//运行方式: node migration.js


const {
    addDepartment,
} = require('./department')

const {
    addUser,
} = require('./user')

const {
    connectionEnd
} = require('./readmysql')



//查询数据库的语句
let s1 = 'select * from department'
let s2 = 'select * from user'


async function main(){
    
    //部门数据迁移
    let departid = await addDepartment(s1)

    console.log('部门id数组',departid)
    //用户数据迁移
    await addUser(s2, departid)
    
    //终止数据库连接
    await connectionEnd()
    

}


main()