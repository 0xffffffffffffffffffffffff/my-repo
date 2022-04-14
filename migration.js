//该文件用于数据库迁移
//将myql里的数据迁移至链上
//运行方式: node migration.js
// 引入 fibos.js

const FIBOS = require('fibos.js')
const fs = require('fs')
const { info, error } = require('./src/util/log4js')

// fibos信息
const testInfo = {
    chainId: 'cf057bbfb72640471fd910bcb67639c22df9f92470936cddc1ade0e2f2e7dc4f',
    keyProvider: '5KQwrPbwdL6PhXujxW37FSSQZ1JiwsST4cqQzDeyXtP79zkvFD3',
    //httpEndpoint: 'http://192.168.57.128:8000',
    httpEndpoint: 'http://127.0.0.1:8888',
}

// 创建 fibos rpc
const rpc = FIBOS(testInfo)

const contract = {
    name: 'testnetbppa1',
    sender: 'testnetbppa1',
    code: fs.readFileSync(`${__dirname}/src/rpc/sfm.wasm`),
    abi: JSON.parse(fs.readFileSync(`${__dirname}/src/rpc/sfm.abi`, 'utf-8')),
}


var mysql = require('mysql');

// 1. 创建连接
var connection = mysql.createConnection({
    host: '192.168.43.105',
    user: 'root',//连接数据库账号
    password: '123',//连接数据库密码
    port: '3306',//端口
    database: 'sfm' // 数据名称
});
let s1 = 'select * from user'
let s2 = 'select * from department'

let departid = []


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
async function test() {

    //读取mysql所有部门信息
    let depart = await RunSQL(s2)

    //部门信息上链 (除fatherid均上链)


    //id链上自增
    let id = 0 //todo


    let fatherid = -2


    //let fatherid = depart[i].father_id //todo
    let departlevel = depart[0].depart_level
    let departname = depart[0].depart_name
    let departdesc = depart[0].depart_desc
    let departorder = depart[0].depart_order
    let orgid = depart[0].org_id //todo
    let cat = `${depart[0].created_at}`
    let uat = `${depart[0].updated_at}`
    let dat = `${depart[0].deleted_at}`
    let usersendfile = depart[0].user_send_file
    let userviewfile = depart[0].user_view_file
    let usersww = ''
    let department = ''
    
    await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)


    
    //用一维数组记录原来MySQL的部门id
    //departid[id++] = depart[k].id


}

async function addDepart1(depart){
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id == 1) {



            //id链上自增
            let id = 0 //todo

            //1级部门fatherid为-1
            let fatherid = -1


            //let fatherid = depart[i].father_id //todo
            let departlevel = depart[i].depart_level
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //todo
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = ''
            let department = ''

            //console.log('fatherid:',depart[i].father_id)
            

            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)
            console.log(departid)

        }
    }

}

async function addDepart2(depart){
    console.log('其它部门开始添加')
    //非一级部门信息上链 (除fatherid均上链)
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id != 1) {

            //id链上自增
            let id = 0 //todo

            //随便定义fatherid
            let fatherid = -2


            //let fatherid = depart[i].father_id //todo
            let departlevel = depart[i].depart_level
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //todo
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = ''
            let department = ''

            //console.log('fatherid:',depart[i].father_id)
            
            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)
            //console.log(departid)
        }
    }
}

async function updatefatherid(depart){
    //更新fatherid字段
    let fatherid
    let id
    let departmentid
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id != 1) {
            console.log('length', departid.length)
            for (let j = 0; j < departid.length; j++) {
                departmentid = `${departid[j]}`
                console.log('数组存储的原mysql的部门id:', departmentid)
                console.log('原mysql的父级部门id', depart[i].father_id)
                //若数组departid中的值等于原MySQL中的fatherid
                //j正好是现在链上自增的fatherid
                if (departmentid == depart[i].father_id) {
                    fatherid = j
                    console.log('fatherid:', fatherid)
                    break    
                } 

            }
            //从数组中查找对应的id
            for (let k = 0; k < departid.length; k++) {
                if (departid[k] == depart[i].id) {
                    id = k
                    console.log('id:', id)
                    break

                }

            }
            console.log('loop:', i)
            console.log('更新fatherid', fatherid)
            console.log('更新部门的id', id)
            await updateDeptData(id, fatherid, -1, "", "", -1, "", "", "", "", "", "", "", "")
        }
    }

}

//添加部门
async function addDepartment(){
    //读取mysql所有部门信息
    let depart = await RunSQL(s2)
    //先单独添加一级部门
    await addDepart1(depart)
    console.log('1级部门添加完成')

    await addDepart2(depart)

    await updatefatherid(depart)
    


    

    

    
   
    //connection.end()

}

async function findDepartID(user,i) {
    let departmentid
    //departid[]存的是部门的id,是int类型;而MySQL中的department_id是字符串类型
    for (let j = 0; j < departid.length; j++) {
        let str = `${departid[j]}`
        console.log('str:',str)
        console.log('user[i].department_id',user[i].department_id)
        if (str == user[i].department_id) {
            departmentid = j
            console.log('查找到用户的部门id', departmentid)
            return departmentid
            //break
        }
    }

}

async function addUser(){
    let user = await RunSQL(s1)
    //console.log('输出',user)
    console.log('一共几个用户',user.length)
    console.log('第一个用户的用户名',user[0].user_name)
    for (let i=0; i < user.length; i++){
        console.log('第几轮循环',i)
        console.log('用户id:',user[i].id)
        //id可能要重新生成
        let id = -1 //todo
        let uuid = i //todo
        console.log('用户名:',user[i].user_name)
        let username = user[i].user_name
        let useraccount = user[i].user_account
        let userpassword = user[i].user_password
        let departmentid = await findDepartID(user,i)
        
        
        //let departmentid = user[i].department_id //todo
        let usertype = user[i].user_type
        let userstatus = user[i].user_status
        let userconfidentiality = user[i].user_confidentiality
        let publishlevel = user[i].publish_level
        let userorder = user[i].user_order
        let userip = user[i].user_ip
        let userspace = user[i].user_space
        let usertotalspace = user[i].user_total_space
        let loginfailures = user[i].login_failures
        let uppasstime = user[i].uppass_time
        let cat = `${user[i].created_at}`
        let uat = `${user[i].updated_at}`
        let dat = `${user[i].deleted_at}`
        let roles = ''
        let salt = ''

        await insertUserData(id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt)


    }


    //connection.end()
}


//以下为rpc函数

const insertUserData = async function (id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt) {
    const text = 'test of user'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplaceuser(
                {
                    id: id,
                    uuid: uuid,
                    username: username,
                    useraccount: useraccount,
                    userpassword: userpassword,
                    departmentid: departmentid,
                    usertype: usertype,
                    userstatus: userstatus,
                    userconfidentiality: userconfidentiality,
                    publishlevel: publishlevel,
                    userorder: userorder,
                    userip: userip,
                    userspace: userspace,
                    usertotalspace: usertotalspace,
                    loginfailures: loginfailures,
                    uppasstime: uppasstime,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    roles: roles,
                    salt: salt,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('User插入成功', useraccount)
                resolve(res)
            }).catch((err) => {
                reject('User插入失败 ' + err)
            })
        })
    })
}

const insertDeptData = async function (id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
    const text = 'test of dept'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacedept(
                {
                    id: id,
                    fatherid: fatherid,
                    departlevel: departlevel,
                    departname: departname,
                    departdesc: departdesc,
                    departorder: departorder,
                    orgid: orgid,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    usersendfile: usersendfile,
                    userviewfile: userviewfile,
                    usersww: usersww,
                    department: department,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('Dept插入成功', departname)
                resolve(res)
            }).catch((err) => {
                reject('Dept插入失败 ' + err)
            })
        })
    })
}

const updateDeptData = async function (id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department) {
    const text = 'test of dept'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updatedept(
                {
                    id: id,
                    fatherid: fatherid,
                    departlevel: departlevel,
                    departname: departname,
                    departdesc: departdesc,
                    departorder: departorder,
                    orgid: orgid,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    usersendfile: usersendfile,
                    userviewfile: userviewfile,
                    usersww: usersww,
                    department: department,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('Dept更新成功', departname)
                resolve(res)
            }).catch((err) => {
                reject('Dept更新失败 ' + err)
            })
        })
    })
}



async function main(){
    

    await addDepartment()

    console.log('部门id数组',departid)

    await addUser()

    connection.end()

}


main()