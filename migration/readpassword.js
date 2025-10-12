//该文件用于获取原golang项目的mysql中的用户密码
//使用场景:用户在使用新的区块链项目时忘记了以前的密码
//使用者在终端输入用户账号，终端会输出用户的密码

var mysql = require('mysql');
var CryptoJS = require("crypto-js");
process.stdin.setEncoding('utf8');


// 创建mysql连接
var connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',//连接数据库账号
    password: '123',//连接数据库密码
    port: '3306',//端口
    database: 'test' // 数据名称
});


// 执行输入的sql语句,返回执行结果
async function RunSQL(sql){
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

// 此函数仅同步读取控制台上的一行。按下“回车”键后，控制台将停止监听数据。
function readlineSync() {
    return new Promise((resolve, reject) => {
        process.stdin.resume();
        process.stdin.on('data', function (data) {
            process.stdin.pause(); // stops after one line reads
            resolve(data);
        });
    });
}

// 此函数用户对mysql存储的用户密码进行aes解密，获取未加密的密码
async function aesDecrypt(data) {
    //16进制字符串 转 WordArray对象
    var wordArray = CryptoJS.enc.Hex.parse(data)
    //WordArray对象 转 Base64字符串
    var ciphertext = CryptoJS.enc.Base64.stringify(wordArray)
      
    let key = 'ba372f02c3921f7d7a3d5f06419b3f2dba372f02c3921f7d7a3d5f06419b3f2d'
    let iv = 'ba372f02c3921f7d7a3d5f06419b3f2d'
    key = CryptoJS.enc.Hex.parse(key)
    iv = CryptoJS.enc.Hex.parse(iv)

    // Decrypt
    var bytes = CryptoJS.AES.decrypt(ciphertext, key, {
        iv: iv,
        mode: CryptoJS.mode.CFB,
        padding: CryptoJS.pad.NoPadding
    });
    var originalText = bytes.toString(CryptoJS.enc.Utf8);

    return originalText

}

async function main(){

    var a

    let inputLine = await readlineSync();
    //console.log('inputLine = ', inputLine);
    let sql= `select * from user where user_account = ${inputLine}`
    a = await RunSQL(sql)
    console.log('用户名', a[0].user_name)
    //console.log('用户账号', a[0].user_password)
    let userpassword = await aesDecrypt(a[0].user_password)
    console.log('解密后的密码',userpassword)
    
    connection.end()
    

}


main()