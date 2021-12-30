// 引入 fibos.js
const FIBOS = require('fibos.js')
const fs = require('fs')

const log = console.log.bind(console)

// fibos信息
const testInfo = {
    chainId: 'cf057bbfb72640471fd910bcb67639c22df9f92470936cddc1ade0e2f2e7dc4f',
    keyProvider: '5KQwrPbwdL6PhXujxW37FSSQZ1JiwsST4cqQzDeyXtP79zkvFD3',
    httpEndpoint: 'http://192.168.112.128:8888',
}

// 创建 fibos rpc
const rpc = FIBOS(testInfo)

// 创建合约账户
const createAccount = async function (name) {
    try {
        const user = await rpc.getAccount(name)
        console.log('链上已存在此用户: ', user)
    } catch (error) {
        const user = await rpc.newaccount({
            creator: 'eosio',
            name,
            owner: 'FO6MRyAjQq8ud7hVNYcfnVPJqcVpscN5So8BhtHuGYqET5GDW5CV',
            active: 'FO6MRyAjQq8ud7hVNYcfnVPJqcVpscN5So8BhtHuGYqET5GDW5CV',
        })
        console.log('创建用户成功')
        console.log(user)
    }
}

const contract = {
    name: 'sfm',
    sender: 'sfm',
    code: fs.readFileSync(`${__dirname}\\sfm.wasm`),
    abi: JSON.parse(fs.readFileSync(`${__dirname}\\sfm.abi`, 'utf-8')),
}

// 部署合约
const deployContract = async function () {
    // setcode
    const { code } = contract
    await rpc.setcode(contract.name, 0, 0, code)

    // setabi
    const { abi } = contract
    await rpc.setabi(contract.name, abi)
}

const getContract = async function (name) {
    // getcode
    const code = await rpc.getCode(name, true)
    console.log('code:', code)

    // getabi
    const abi = await rpc.getAbi(name, true)
    console.log('abi:', abi)
}

const insertData = async function () {
    const text = 'test of todo'
    rpc.contract(contract.name).then((ctx) => {
        ctx.emplaceuser(
            {
                id: 11,
                uuid: '0000001',
                username: 'zhangsan',
                useraccount: '0000001',
                userpassword: '1234567890',
                departmentid: '1',
                usertype: '1',
                userstatus: 'jimi',
                userconfidentiality: '2',
                publishlevel: 2,
                userorder: 1,
                userip: '123231',
                userspace: 123,
                usertotalspace: 21332,
                loginfailures: 10,
                uppasstime: '123',
                createdat: '123',
                updatedat: '354',
                deletedat: '234',
                roles: '123',
                salt: 'salt',
            },
            { authorization: [contract.sender] },
        ).then((res) => {
            console.log('插入成功', res)
        }).catch((err) => {
            console.log('插入失败', err)
        })
    })
}

const fetchData = async function () {
    rpc.getTableRows(true, contract.sender, contract.name, 'users')
        .then((data) => {
            log({ todos: data.rows })
        })
        .catch((e) => {
            log(e)
        })
}

const __main = async function (params) {
    // 测试与区块链的连接，将区块链的第一块打印出来
    const info = await rpc.getBlock(1)
    console.log(info)

    // 创建用户
    await createAccount('sfm')

    // 部署合约
    await deployContract()

    // 查看合约
    await getContract('sfm')

    // 调用合约
    await insertData()

    // 查看合约数据
    await fetchData()
}

__main()
