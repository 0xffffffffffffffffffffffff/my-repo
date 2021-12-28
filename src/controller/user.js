const jwt = require('../middleware/jwt')
const {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfobycondition,
    getDepartAll,
    getFileAll
} = require('../service/user')

const userAll = async function(ctx) {
    ctx.body = await getUserAll()
}

const userLogin = async function(ctx) {
    let body = ctx.request.body
    let {useraccount, userpassword} = ctx.request.body
    const u = await getUser(useraccount, userpassword)
    console.log('userLogin', u)
    if (u != null) {
        let userid = u.getDataValue('id')
        const token = jwt.setToken(userid, useraccount)
        ctx.body = token
    } else {
        ctx.body = 'login failed.\n'
    }
}

const userInfo = async function(ctx) {
    let useraccount = ctx.state.useraccount
    let userid = ctx.state.userid
    const info = await getUserInfo(useraccount)
    ctx.body = info 
}

const selectbycondition = async function(ctx) {
    let {index,size,searchname,searchdepart,searchaccount} = ctx.request.body
    //筛选条件
    let type=0
    var message=["",searchname,searchdepart,searchaccount];
    if(searchname!=""){type=1}
    if(searchdepart!=""){type=2}
    if(searchaccount!=""){type=3}
    console.log(index,size,searchname,searchdepart,searchaccount)
    ctx.body = await getUserInfobycondition(index,size,type,message[type])
}
const depertall = async function(ctx) {
    ctx.body = await getDepartAll()
}
const fileall = async function(ctx) {
    ctx.body = await getFileAll()
}

// getCurrentUser 获取当前登录的用户信息
const getCurrentUser = async function(ctx) {
    let useraccount = ctx.state.useraccount
    let userid = ctx.state.userid
    const info = await getUserInfo(useraccount)
    ctx.body = info
}

module.exports = {
    userAll,
    userLogin,
    userInfo,
    selectbycondition,
    depertall,
    fileall,
    getCurrentUser,
}