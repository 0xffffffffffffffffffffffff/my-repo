//以下为rpc函数


const { info, error } = require('../src/util/log4js')

// 引入 fibos.js
const FIBOS = require('fibos.js')
const fs = require('fs')

// fibos信息
const testInfo = {
    //chainId: 'cf057bbfb72640471fd910bcb67639c22df9f92470936cddc1ade0e2f2e7dc4f',  //测试链id
    chainId: '68cee14f598d88d340b50940b6ddfba28c444b46cd5f33201ace82c78896793a',  //工具链id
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

const insertUserData = async function (id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey,backkey,valid) {
    const text = 'test of user'
    if(pubkey===undefined)pubkey=""
    if(backkey===undefined)backkey=""
    if(valid===undefined)valid=""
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
                    pubkey: pubkey,
                    backkey: backkey,
                    valid: valid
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

const insertFileData = async function (id, cat, uat, dat, ipfshash, userid, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count,filekey,iv) {
    const text = 'test of file'
    if(filekey===undefined){
        filekey=""
    }
    if(iv===undefined){
        iv=""
    }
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
                    filekey: filekey,
                    iv: iv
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

const insertSendData = async function (id, fileid, userid, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid,filekey,iv,approvers,abstract) {
    const text = 'test of Pub'
    if(iv===undefined){
        iv=""
    }
    if(filekey===undefined){
        filekey=""
    }
    if(approvers===undefined){
        approvers=""
    }
    if(abstract===undefined){
        abstract=""
    }
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacesend(
                {
                    id: id,
                    fileid: fileid,
                    userid: userid,
                    senddate: senddate,
                    validtime: validtime,
                    enddate: enddate,
                    receiver: receiver,
                    status: status,
                    detail: detail,
                    approvehis: approvehis,
                    comments: comments,
                    approver: approver,
                    subapprover: subapprover,
                    fileapproval: fileapproval,
                    maxclass: maxclass,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    senddeptid: senddeptid,
                    filekey: filekey,
                    iv: iv,
                    approvers: approvers,
                    abstract: abstract
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('Send插入成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Send插入失败 ' + err)
            })
        })
    })
}

const insertPubData = async function (id, fileid, userid, publishdate, pubdeptid, validtime, enddate, status, detail, approveresult, comments, approvehis, approver, subapprover, fileapproval, maxclass, cat, uat, dat,pubuserid,abstract) {
    const text = 'test of Pub'
    console.log(pubuserid,abstract)
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacepub(
                {
                    id: id,
                    fileid: fileid,
                    userid: userid,
                    publishdate: publishdate,
                    pubdeptid: pubdeptid,
                    validtime: validtime,
                    enddate: enddate,
                    status: status,
                    detail: detail,
                    approveresult: approveresult,
                    comments: comments,
                    approvehis: approvehis,
                    approver: approver,
                    subapprover: subapprover,
                    fileapproval: fileapproval,
                    maxclass: maxclass,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    pubuserid:pubuserid,
                    abstract:abstract
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('Pub插入成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Pub插入失败 ' + err)
            })
        })
    })
}

const insertConfigData = async function (id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal) {
    const text = 'test of config'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplaceconf(
                {
                    id: id,
                    pwdlen: pwdlen,
                    pwdnum: pwdnum,
                    pwdvp: pwdvp,
                    validityst: validityst,
                    usersf: usersf,
                    defaultcu: defaultcu,
                    userrf: userrf,
                    filemvp: filemvp,
                    usermc: usermc,
                    filemc: filemc,
                    sendal: sendal,
                    publishal: publishal,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('config插入成功')
                resolve(res)
            }).catch((err) => {
                reject('config插入失败 ' + err)
            })
        })
    })

}

const insertCasbData = async function (ptype, v0, v1, v2, v3, v4, v5) {
    const text = 'test of casb'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacecasb(
                {
                    ptype: ptype,
                    v0: v0,
                    v1: v1,
                    v2: v2,
                    v3: v3,
                    v4: v4,
                    v5: v5,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('casbin插入成功', ptype, v0, v1, v2, v3)
                resolve(res)
            }).catch((err) => {
                reject('casbin插入失败 ' + err)
            })
        })
    })
}

const insertLogData = async function (id, useraccount, username, loginip, acttime, act, description, result, cat, uat, dat) {
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacewelog(
                {
                    id: id,
                    useraccount: useraccount,
                    username: username,
                    loginip: loginip,
                    acttime: acttime,
                    act: act,
                    description: description,
                    result: result,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                },
                { authorization: [contract.sender] },
            ).then((res) => {
                info('welog插入成功', useraccount, act, result)
                resolve(res)
            }).catch((err) => {
                reject('welog插入失败 ' + err)
            })
        })
    })

}

module.exports = {
    insertUserData,
    insertDeptData,
    updateDeptData,
    insertFileData,
    insertSendData,
    insertPubData,
    insertConfigData,
    insertCasbData,
    insertLogData
}