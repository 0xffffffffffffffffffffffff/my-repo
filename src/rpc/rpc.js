// 引入 fibos.js
const FIBOS = require('fibos.js')
const fs = require('fs')
const {info, error} = require('../util/log4js')
const {getDepartmentIdByDepartmentName} = require("../service/department");
const utils = require("../util/excel");
const excelutils = require('../util/excel');
// fibos信息
const testInfo = {
    //chainId: 'cf057bbfb72640471fd910bcb67639c22df9f92470936cddc1ade0e2f2e7dc4f',  //测试链id
    chainId: '68cee14f598d88d340b50940b6ddfba28c444b46cd5f33201ace82c78896793a',    //工具链id
    //keyProvider:'5KQwrPbwdL6PhXujxW37FSSQZ1JiwsST4cqQzDeyXtP79zkvFD3',
    keyProvider: '5K2SnX6jVPDVgZfSaygvCMN1N1crkvyCKG2UL8jZyycSEjt5S1q',
    //httpEndpoint: 'http://192.168.57.128:8000',
    httpEndpoint: 'http://127.0.0.1:8888',
}

// 创建 fibos rpc
const rpc = FIBOS(testInfo)

// 创建合约账户
const createAccount = async function (name) {
    try {
        const user = await rpc.getAccount(name)
        info('链上已存在此用户: ', user)
    } catch (error) {
        const user = await rpc.newaccount({
            creator: 'eosio',
            name,
            owner: 'FO6MRyAjQq8ud7hVNYcfnVPJqcVpscN5So8BhtHuGYqET5GDW5CV',
            active: 'FO6MRyAjQq8ud7hVNYcfnVPJqcVpscN5So8BhtHuGYqET5GDW5CV',
        })
        info(`创建 ${name} 用户成功`)
    }
}

const contract = {
    name: 'testnetbppa1',
    sender: 'testnetbppa1',
    code: fs.readFileSync(`${__dirname}/sfm.wasm`),
    abi: JSON.parse(fs.readFileSync(`${__dirname}/sfm.abi`, 'utf-8')),
}

// 部署合约
const deployContract = async function () {
    // setcode
    const {code} = contract
    await rpc.setcode(contract.name, 0, 0, code)

    // setabi
    const {abi} = contract
    await rpc.setabi(contract.name, abi)
}

const getContract = async function (name) {
    // getcode
    const code = await rpc.getCode(name, true)
    info('code 已部署')

    // getabi
    const abi = await rpc.getAbi(name, true)
    info('abi 已部署')
    return code
}

const insertUserData = async function (id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey, backkey, valid) {
    const text = 'test of user'
    if (pubkey === undefined) pubkey = ""
    if (backkey === undefined) backkey = ""
    if (valid === undefined) valid = ""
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('User插入成功', useraccount)
                resolve(res)
            }).catch((err) => {
                reject('User插入失败 ' + err)
            })
        })
    })
}

const updateUserData = async function (id, uuid, username, useraccount, userpassword, departmentid, usertype, userstatus, userconfidentiality, publishlevel, userorder, userip, userspace, usertotalspace, loginfailures, uppasstime, cat, uat, dat, roles, salt, pubkey, backkey, valid) {
    const text = 'test of user'
    if (pubkey === undefined) pubkey = ""
    if (backkey === undefined) backkey = ""
    if (valid === undefined) valid = ""
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updateuser(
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('User更新成功', useraccount)
                resolve(res)
            }).catch((err) => {
                reject('User更新失败 ' + err)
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
                {authorization: [contract.sender]},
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Dept更新成功', departname)
                resolve(res)
            }).catch((err) => {
                reject('Dept更新失败 ' + err)
            })
        })
    })
}


const insertFileData = async function (id, cat, uat, dat, ipfshash, userid, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count, filekey, iv) {
    const text = 'test of file'
    if (filekey === undefined) {
        filekey = ""
    }
    if (iv === undefined) {
        iv = ""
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('File插入成功', filename, ipfshash)
                resolve(res)
            }).catch((err) => {
                reject('File插入失败 ' + err)
            })
        })
    })
}

const updateFileData = async function (id, cat, uat, dat, ipfshash, userid, filename, size, type, uploaddate, classification, version, sendrecords, publishrecords, filefrom, elements, count, filekey, iv) {
    const text = 'test of file'
    if (filekey == undefined) {
        filekey = ""
    }
    if (iv === undefined) {
        iv = ""
    }
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updatefile(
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('File更新成功', filename, ipfshash)
                resolve(res)
            }).catch((err) => {
                reject('File更新失败 ' + err)
            })
        })
    })
}

const insertPerData = async function (id, cat, uat, dat, namexx, permission, path, method, createby, updateby, roles) {
    const text = 'test of per'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplaceper(
                {
                    id: id,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    namexx: namexx,
                    permission: permission,
                    path: path,
                    method: method,
                    createby: createby,
                    updateby: updateby,
                    roles: roles,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Per插入成功', namexx, permission, path, method)
                resolve(res)
            }).catch((err) => {
                reject('Per插入失败 ' + err)
            })
        })
    })
}

const updatePerData = async function (id, cat, uat, dat, namexx, permission, path, method, createby, updateby, roles) {
    const text = 'test of per'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updateper(
                {
                    id: id,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    namexx: namexx,
                    permission: permission,
                    path: path,
                    method: method,
                    createby: createby,
                    updateby: updateby,
                    roles: roles,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Per更新成功', namexx, permission, path, method)
                resolve(res)
            }).catch((err) => {
                reject('Per更新失败 ' + err)
            })
        })
    })
}

const insertPubData = async function (id, fileid, userid, publishdate, pubdeptid, validtime, enddate, status, detail, approveresult, comments, approvehis, approver, subapprover, fileapproval, maxclass, cat, uat, dat, pubuserid, abstract) {
    const text = 'test of Pub'
    console.log(pubuserid, abstract)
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
                    pubuserid: pubuserid,
                    abstract: abstract
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Pub插入成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Pub插入失败 ' + err)
            })
        })
    })
}

const updatePubData = async function (id, fileid, userid, publishdate, pubdeptid, validtime, enddate, status, detail, approveresult, comments, approvehis, approver, subapprover, fileapproval, maxclass, cat, uat, dat) {
    const text = 'test of Pub'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updatepub(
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
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Pub更新成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Pub更新失败 ' + err)
            })
        })
    })
}

const insertSendData = async function (id, fileid, userid, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid, filekey, iv, approvers, abstract) {
    const text = 'test of Pub'
    if (iv === undefined) {
        iv = ""
    }
    if (filekey === undefined) {
        filekey = ""
    }
    if (approvers === undefined) {
        approvers = ""
    }
    if (abstract === undefined) {
        abstract = ""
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Send插入成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Send插入失败 ' + err)
            })
        })
    })
}

const updateSendData = async function (id, fileid, userid, senddate, validtime, enddate, receiver, status, detail, approvehis, comments, approver, subapprover, fileapproval, maxclass, cat, uat, dat, senddeptid, filekey, iv) {
    if (filekey == undefined) {
        filekey = ""
    }
    if (iv == undefined) {
        iv = ""
    }
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updatesend(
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
                    iv: iv
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Send更新成功', fileid)
                resolve(res)
            }).catch((err) => {
                reject('Send更新失败 ' + err)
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('welog插入成功', useraccount, act, result)
                resolve(res)
            }).catch((err) => {
                reject('welog插入失败 ' + err)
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('config插入成功')
                resolve(res)
            }).catch((err) => {
                reject('config插入失败 ' + err)
            })
        })
    })

}

const updateConfigData = async function (id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal) {
    const text = 'test of config'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updateconfig(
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('config更新成功')
                resolve(res)
            }).catch((err) => {
                reject('config更新失败 ' + err)
            })
        })
    })
}

const insertRoleData = async function (id, cat, uat, dat, name, info, creatby, updateby, permissions, users) {
    const text = 'test of role'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacerole(
                {
                    id: id,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    name: name,
                    info: info,
                    creatby: creatby,
                    updateby: updateby,
                    permissions: permissions,
                    users: users,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('role插入成功', name, info)
                resolve(res)
            }).catch((err) => {
                reject('role插入失败 ' + err)
            })
        })
    })
}

const updateRoleData = async function (id, cat, uat, dat, name, info, creatby, updateby, permissions, users) {
    const text = 'test of role'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updaterole(
                {
                    id: id,
                    cat: cat,
                    uat: uat,
                    dat: dat,
                    name: name,
                    info: info,
                    creatby: creatby,
                    updateby: updateby,
                    permissions: permissions,
                    users: users,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('role更新成功', name, info)
                resolve(res)
            }).catch((err) => {
                reject('role更新失败 ' + err)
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
                {authorization: [contract.sender]},
            ).then((res) => {
                info('casbin插入成功', ptype, v0, v1, v2, v3)
                resolve(res)
            }).catch((err) => {
                reject('casbin插入失败 ' + err)
            })
        })
    })
}

const updateCasbData = async function (ptype, v0, v1, v2, v3, v4, v5) {
    const text = 'update of casb'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.updatecasb(
                {
                    ptype: ptype,
                    v0: v0,
                    v1: v1,
                    v2: v2,
                    v3: v3,
                    v4: v4,
                    v5: v5,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('casbin更新成功', ptype, v0, v1, v2, v3)
                resolve(res)
            }).catch((err) => {
                reject('casb更新失败 ' + err)
            })
        })
    })
}

const deleteCasbData = async function (v5) {
    const text = 'delete of casb'
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.destorycasb(
                {
                    v5: v5,
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('casbin删除成功', v5)
                resolve(res)
            }).catch((err) => {
                reject('casb删除失败 ' + err)
            })
        })
    })
}

const insertPubmap = async function (id, pubid, userid, abstract, iv) {
    return new Promise((resolve, reject) => {
        rpc.contract(contract.name).then((ctx) => {
            ctx.emplacepbmap(
                {
                    id: id,
                    pubid: pubid,
                    userid: userid,
                    abstract: abstract,
                    iv: iv
                },
                {authorization: [contract.sender]},
            ).then((res) => {
                info('Pubmap插入成功', id, pubid, userid, abstract)
                resolve(res)
            }).catch((err) => {
                reject('Pubmap插入失败 ' + err)
            })
        })
    })
}

const fetchData = async function (table) {
    return new Promise((resolve, reject) => {
        rpc.getTableRows(true, contract.sender, contract.name, table).then((data) => {
            resolve(data)
        }).catch((e) => {
            reject(e)
        })
    })
}

const main = async function (params) {
    // 测试与区块链的连接，将区块链的第一块打印出来
    try {
        const block1 = await rpc.getBlock(1)
        info('rpc 连接成功')
        try {
            const contract = await getContract('testnetbppa1')
            if (contract.wasm == "") {
                await init()
            } else {
                info(`${contract.account_name} 合约已部署`)
                //console.log(contract)
            }
        } catch (e) {
            info('rpc 初始化...')
            await init()
        }
    } catch (e) {
        error('rpc 连接失败', e)
    }
}

const init = async function (params) {
    // 创建用户
    await createAccount('testnetbppa1')

    // 部署合约
    await deployContract()

    // 查看合约
    //await getContract('testnetbppa1')

    // 初始化一些测试数据
    // await initData()
    await init2()
}

function wait(ms) {
    return new Promise(resolve => setTimeout(() => resolve(), ms));
};
//import list data
const init2 = async function () {
    //生成系统三员
    await insertUserData(6, "0000006", "sysadmin", "sysadmin", "$2a$10$EZZSgQ5TpwiQCJyp0gs3SOJBVQTNY66/tc7a9hSYHlXX2vcDA/cWS", 3, "系统管理员", "2", "jimi", 2, 2, "", 200 * 1000 * 1000, 2000 * 1000 * 1000, 2, "12", Date.now().toString(), Date.now().toString(), "", "sysadmin", "salt1", "")
    await insertUserData(6, "0000007", "secadmin", "secadmin", "$2a$10$sdGX6fDVyGOsb4If9ZNwsuVhN9LJYd1KQtlDFTNzKJKPrHM0OyPzK", 3, "安全保密管理员", "2", "jimi", 2, 2, "", 200 * 1000 * 1000, 2000 * 1000 * 1000, 2, "12", Date.now().toString(), Date.now().toString(), "", "secadmin", "salt1", "")
    await insertUserData(6, "0000008", "auditor", "auditor", "$2a$10$ge60NVRXoK/VXsXsk8q48u3mLBuKIQSGFO1Q/fxYDxGe1z5Hy3f82", 3, "审计员", "2", "jimi", 2, 2, "", 200 * 1000 * 1000, 2000 * 1000 * 1000, 2, "12", Date.now().toString(), Date.now().toString(), "", "auditor", "salt1", "")

    info("正在进行批量导入服务...")
    const users = await excelutils.exExcel();
    var userlist = []
    list = Object.entries(users)
    for (let i of list) {
        userlist.push(i[1]);
    }
    importlistapi(userlist)
}

const importlistapi = async function (list) {
    await insertDeptData(0, -1, 1, "航天科工南京晨光集团", "main", 1, "航天科工南京晨光集团", Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department")

    var departmentset = new Set();
    //get all department name in list & create department first
    for (let i of list) {
        departmentset.add(i.departmentname)
    }
    //批量导入部门
    for (let value of departmentset) {
        await insertDeptData(0, 0, 2, value, "", 2, value, Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department");
    }
    await wait(5000);
    // info("sleep over");
    //批量导入员工
    for (let i of list) {
        let departmentid = await getDepartmentIdByDepartmentName(i.departmentname)
        let id = parseInt(departmentid, 10)
        await insertUserData(1, i.uuid, i.username, i.accountname, "$2a$10$SkBnqdzBFdDeBpfOWbZqCOxw7XM4CA4CQFKWuyVi7H9G2EAeURkpC", id, "普通用户", "2", i.securitylevel, 2, 2, "192.168.168.168", 20000 * 1000 * 1000, 20000 * 1000 * 1000, 2, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")
    }
    //生成基础角色策略规则
    await insertConfigData(1, 10, 5, 16, "2022-03-07 22:01:11", "open", "open", "open", 20, "核心商密", "普通商密", 2, 1)
    await insertCasbData("p", "普通用户", "/sfm/user/*", "GET", "allow", "", 1)
    await insertCasbData("p", "普通用户", "/sfm/user/*", "POST", "allow", "", 1)
    await insertCasbData("p", "领导", "/sfm/user/*", "GET", "allow", "", 1)
    await insertCasbData("p", "领导", "/sfm/user/*", "POST", "allow", "", 1)
    //生成员工角色策略
    for (let i of list) {
        await insertCasbData("g", i.username, "普通用户", "", "", "", 1)
    }
}


const initData = async function () {

    // await updateUserData(1,"","","","",-1,"员工","","",-1,-1,"",-1,-1,-1,"","","","","","")
    await insertUserData(1, "0000001", "zhangsan01", "0000001", "$2a$10$qzDE1QozU7SjiucXFPNbqe0pClxwMKi358q5an8VN4x86aWjQGYMK", 1, "领导", "2", "jimi", 2, 2, "192.168.168.168", 200 * 1000 * 1000, 2000 * 1000 * 1000, 1, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")
    await insertUserData(2, "0000002", "zhangsan02", "0000002", "$2a$10$mEAQC8mbaEI6olXziGWTXe/mVsKkiVu3.It0RVemp5XHbhx9ujrye", 1, "普通用户", "2", "jimi", 2, 2, "192.168.168.168", 200 * 1000 * 1000, 2000 * 1000 * 1000, 1, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")
    await insertUserData(3, "0000003", "zhangsan03", "0000003", "$2a$10$SkBnqdzBFdDeBpfOWbZqCOxw7XM4CA4CQFKWuyVi7H9G2EAeURkpC", 1, "普通用户", "2", "jimi", 2, 2, "192.168.168.168", 200 * 1000 * 1000, 2000 * 1000 * 1000, 1, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")
    await insertUserData(4, "0000004", "zhangsan04", "0000004", "$2a$10$nO9WfVZiec5PXyOzA.66ceNWZsq9U3JeUWwkm5rpEMRzQTZaYT/gK", 2, "普通用户", "2", "jimi", 2, 2, "192.168.168.168", 200 * 1000 * 1000, 2000 * 1000 * 1000, 0, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")
    await insertUserData(5, "0000005", "zhangsan05", "0000005", "$2a$10$DBaEVIBEOkqznHHhRdpDWuRUQ4nLnA..X7.MgztECPbiBBLpmdpWq", 2, "普通用户", "2", "jimi", 2, 2, "192.168.168.168", 200 * 1000 * 1000, 2000 * 1000 * 1000, 2, "12", Date.now().toString(), Date.now().toString(), "", "user", "salt1", "")

    await insertDeptData(0, -1, 1, "main", "ceshi", 1, "org01", Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department")
    //insert after this

    await insertDeptData(1, 0, 2, "submain", "node:ceshi", 2, "org01", Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department")
    await insertDeptData(1, 0, 2, "submain1", "node:ceshi", 2, "org01", Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department")
    await insertDeptData(2, 0, 2, "submain2", "node:ceshi", 3, "org01", Date.now().toString(), Date.now().toString(), "", "open", "open", "users", "department")
    // //await updateDeptData(1,11,1,"update","node：ceshi",1,"org01","","update","send","view","users","department")

    // var pubuserid=[]
    // pubuserid.push(123)
    // pubuserid.push(2324)
    // var abstract=[]
    // abstract.push("2131")
    // abstract.push("123123")
    //await insertPubData(1,1,1,Date.now().toString(),1,"","","1","","","","","","","2","",Date.now().toString(),Date.now().toString(),"",pubuserid,abstract)
    //await insertSendData(1,1,1,Date.now().toString(),"","",1,"status","","","","","","fileapproval",1,Date.now().toString(),Date.now().toString(),"",1,"","",pubuserid,abstract)
    //await updateSendData(1,1,1,"update","4","5","6","7","8","9","10","11","12","13","14","15","16","17",1,)
    //await insertLogData(1,"1","2","3","4","5","6","7","8","9","10",)
    await insertConfigData(1, 10, 5, 16, "2022-03-07 22:01:11", "open", "open", "open", 20, "核心商密", "普通商密", 2, 1)

    await insertCasbData("p", "普通用户", "/sfm/user/*", "GET", "allow", "", 1)
    await insertCasbData("p", "普通用户", "/sfm/user/*", "POST", "allow", "", 1)
    await insertCasbData("p", "领导", "/sfm/user/*", "GET", "allow", "", 1)
    await insertCasbData("p", "领导", "/sfm/user/*", "POST", "allow", "", 1)
    await insertCasbData("p", "0000002", "/sfm/user/filesend", "POST", "deny", "", 1)
    await insertCasbData("g", "0000001", "领导", "", "", "", 1)
    await insertCasbData("g", "0000002", "普通用户", "", "", "", 1)
    await insertCasbData("g", "0000003", "普通用户", "", "", "", 1)
    await insertCasbData("g", "0000004", "普通用户", "", "", "", 1)
    await insertCasbData("g", "0000005", "普通用户", "", "", "", 1)

}

module.exports = {
    insertUserData,
    updateUserData,
    insertDeptData,
    updateDeptData,
    insertFileData,
    updateFileData,
    insertPerData,
    updatePerData,
    insertPubData,
    updatePubData,
    insertSendData,
    updateSendData,
    insertLogData,
    insertConfigData,
    updateConfigData,
    insertRoleData,
    updateRoleData,
    insertCasbData,
    deleteCasbData,
    updateCasbData,
    insertPubmap,
    fetchData,
    init,
    main,
}

//await insertUserData(1,"0000001","zhangsan01","0000001","1234567890",2,"普通用户","2","jimi",2,2,"192.168.168.168",200,2000,20,"12","1572237674282","2","2","2","salt1",)
//await insertUserData(3,"0000001","zhangsan01","0000001","1234567890",2,"普通用户","2","jimi",2,2,"192.168.168.168",200,2000,20,"12","1572237674282","2","2","2","salt1",)
//await updateUserData(1,"","update","0000001","1234567890",0,"普通用户","1","jimi",2,2,"192.168.168.168",200,2000,20,"12","","","","","salt1",)
//await insertDeptData(1,11,1,"ceshi","node：ceshi",1,"org01","cat","uat","dat","send","view","users","department",)
//await insertDeptData(4,11,1,"ceshi","node：ceshi",1,"org01","cat","uat","dat","send","view","users","department",)
//await updateDeptData(1,0,2,"update","node：ceshi",1,"org01","","update","send","view","users","department","ww",)
//await insertFileData(1,"cat","uat","dat","ipfshash",1,"filename","size","type","uploaddate","classification",1,"sendrecords","publishrecords","filefrom","elements",1,)
//await insertFileData(3,"cat","uat","dat","ipfshash",1,"filename","size","type","uploaddate","classification",1,"sendrecords","publishrecords","filefrom","elements",1,)
//await updateFileData(1,"","","","update",1,"filename","size","type","uploaddate","classification",1,"sendrecords","publishrecords","filefrom","elements",1,)
//await insertPerData(1,"aa","bb","11","22","33","44","55","66","77","88",)
//await insertPerData(3,"aa","bb","11","22","33","44","55","66","77","88",)
//await updatePerData(1,"","update","11","22","33","44","55","66","77","88",)
//await insertPubData(1,2,2,"3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18",)
//await insertPubData(3,2,2,"3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18",)
//await updatePubData(1,-1,3,"update","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18",)
//await insertSendData(1,1,1,"3","4","5","6","7","8","9","10","11","12","13","14","15","16","17",1,)
//await insertSendData(3,1,1,"3","4","5","6","7","8","9","10","11","12","13","14","15","16","17",1,)
//await updateSendData(1,-1,2,"update","4","5","6","7","8","9","10","11","12","13","14","15","16","17",1,)
//await insertLogData(1,"1","2","3","4","5","6","7","8","9","10",)
//await insertLogData(5,"1","2","3","4","5","6","7","8","9","10",)
//await insertConfigData(1,1,1,1,"ww","ww","ww","ww",1,"ww","ww",1,1,)
//await insertConfigData(3,1,1,1,"ww","ww","ww","ww",1,"ww","ww",1,1,)
//await updateConfigData(1,-1,2,3,"update","ww","ww","ww",1,"ww","ww",1,1,)
//await insertRoleData(1,"ww","ww","ww","ww","ww","ww","ww","per","user",)
//await insertRoleData(3,"ww","ww","ww","ww","ww","ww","ww","per","user",)
//await insertRoleData(7,"ww","ww","ww","ww","ww","ww","ww","per","user",)
//await updateRoleData(1,"","ff","ff","ff","ff","ff","ff","per","user",)
//await insertCasbData("11","11","11","11","11","11",2)
//await insertCasbData("22","22","22","22","22","22",4)
//await insertCasbData("33","33","33","33","33","33",5)
//await deleteCasbData(0)
//await deleteCasbData(2)
//await updateCasbData("88","88","88","88","88","88",0)
