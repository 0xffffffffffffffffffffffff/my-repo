var mysql = require('mysql');

const {
    insertLogData,
} = require('./rpc')


// 1. 创建连接
var connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',//连接数据库账号
    password: 'you@xuan123.',//连接数据库密码
    port: '3306',//端口
    database: 'syslog' // 数据名称
});

let sql= 'select * from syslog'


async function runSQL(sql){
    return new Promise( (success, err)=>{
        connection.query(sql, (err, result)=>{
            if (err){
                console.log('[query ERROR-', err.message,sql)
                return
            }
            success(result)
        })

    })

}

async function main(){

    let syslog = await runSQL(sql)

    for (let i=0; i < syslog.length; i++){

        let id = -1 //todo
        let useraccount = syslog[i].user_account
        let username = syslog[i].user_name
        let loginip = syslog[i].login_ip
        let acttime = syslog[i].action_date
        let act = syslog[i].action
        let description = syslog[i].description
        let result = syslog[i].result
        let cat = `${syslog[i].created_at}`
        let uat = `${syslog[i].updated_at}`
        let dat = `${syslog[i].deleted_at}`
        if (dat == 'NULL'||dat == 'null'){
            dat = ''
        }
        

        await insertLogData(id, useraccount, username, loginip, acttime, act, description, result, cat, uat, dat)


    }

    //终止数据库连接
    await connectionEnd()
    
}


main()

