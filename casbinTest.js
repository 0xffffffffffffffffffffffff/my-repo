// 在sfm-server目录下执行node casbinTest.js可执行本文件
// 执行本文件前需要启动fibos, tracker, server
// 本文件为casbin策略使用示例，以后在项目中删除本文件
const Enforcer = require('./src/service/enforcer')

/*
casbin策略例子如下

p, yuangong, /user/*, get, allow
p, yuangong, /user/*, post, allow
p, 0000002, /user/upload, post, deny
g, 0000002, yuangong

p 表示对用户或者对角色的策略
g 表示将用户加入到角色中

通过 增加/删除 deny规则 来控制用户的权限

casbin策略存储在链上的casbin_rule表中

*/

const casbinTest1 = async function () {
    // ==================================================================
    const enforcer = Enforcer.New()
    // 查看所有策略
    const policy = await enforcer.getPolicy()
    console.log('policy', policy)
    /* 
    输出如下
    policy [
        [ 'yuangong', '/user/*', 'get', 'allow' ],
        [ 'yuangong', '/user/*', 'post', 'allow' ],
        [ '0000002', '/user/uploadmyspace', 'post', 'deny' ]
    ]
    */
    // ==================================================================
    // 查看0000002用户的策略
    let userPolicy = await enforcer.getFilteredPolicy(0, '0000002')
    console.log('userPolicy', userPolicy)
    // 输出
    // userPolicy [ [ '0000002', '/user/uploadmyspace', 'post', 'deny' ] ]

    // ==================================================================
    // 用户是否能用post方法访问/user/uploadmyspace
    let canPost = await enforcer.enforce('0000002', '/user/uploadmyspace', 'post')
    console.log('canPost', canPost) // false
    // 用户是否能用post方法访问/user/uploadmyspace
    let canGet = await enforcer.enforce('0000002', '/user/uploadmyspace', 'get')
    console.log('canGet', canGet) // true

    // ==================================================================
    // 添加策略
    // 禁止用户0000002发送文件
    const added = await enforcer.addPolicy('0000002', '/user/filesend', 'post', 'deny') 
    console.log('added', added) 
    // 查看策略是否生效
    let canSend = await enforcer.enforce('0000002', '/user/filesend', 'post')
    console.log('canSend', canSend) // 输出应该为false

    // ==================================================================
    // 删除策略
    // 允许用户0000002发送文件
    const removed = await enforcer.removePolicy('0000002', '/user/filesend', 'post', 'deny') 
    console.log('removed', removed) 
    // 查看策略是否生效
    let canSend2 = await enforcer.enforce('0000002', '/user/filesend', 'post')
    console.log('canSend2', canSend2) // 输出应该为true
}

// 执行函数
casbinTest1()

/*
[request_definition]
r = sub, obj, act

[policy_definition]
p = sub, obj, act, eft

[role_definition]
g = _, _

[policy_effect]
e = some(where (p.eft == allow)) && !some(where (p.eft == deny))

[matchers]
m = g(r.sub, p.sub) && keyMatch(r.obj, p.obj) && regexMatch(r.act, p.act)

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
*/