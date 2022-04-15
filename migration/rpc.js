//以下为rpc函数


const { info, error } = require('../src/util/log4js')

// 引入 fibos.js
const FIBOS = require('fibos.js')
const fs = require('fs')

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
    code: fs.readFileSync(`../src/rpc/sfm.wasm`),
    abi: JSON.parse(fs.readFileSync(`../src/rpc/sfm.abi`, 'utf-8')),
}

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

const insertFileData = async function (id, cat, uat, dat, ipfshash, userid, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count) {
    const text = 'test of file'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacefile(
                {
                    id: id,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    ipfshash: ipfshash,
                    userid: userid,
                    filename: filename,
                    size: size,
                    type: type,
                    uploaddate: uploaddate,
                    classification: classification,
                    version: version,
                    sendrecords: sendrecords,
                    publishrecords: publishrecords,
                    filefrom: filefrom,
                    elements: elements,
                    count: count,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('File插入成功', filename, ipfshash)
                resolve(res)
            }).catch((err) => {
                reject('File插入失败 ' + err)
            })
        })
    })
}

module.exports = {
    insertUserData,
    insertDeptData,
    updateDeptData,
    insertFileData
}