var mysql = require('mysql');

// 1. 创建连接
var connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',//连接数据库账号
    password: 'you@xuan123.',//连接数据库密码
    port: '3306',//端口
    database: 'sfm' // 数据名称
});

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

async function connectionEnd(){
    connection.end()
    

}



module.exports = {
    runSQL,
    connectionEnd
}