const jwt = require('../middleware/jwt')
const User = require('../models/user')
const {
    getUserAll,
    getUser,
    getUserInfo,
} = require('../service/user')

const userAll = async function(ctx) {
    ctx.body = ctx.state.useraccount
}

const userLogin = async function(ctx) {
    let body = ctx.request.body
    let {useraccount, userpassword} = ctx.request.body
    const u = await getUser(useraccount, userpassword)
    console.log(u)
    if (u != null) {
        const token = jwt.setToken(useraccount)
        ctx.body = token + '\n'
    } else {
        ctx.body = 'login failed.\n'
    }
}

const userInfo = async function(ctx) {
    let useraccount = ctx.state.useraccount
    const { username } = await getUserInfo(useraccount)
    ctx.body = username 
}

module.exports = {
    userAll,
    userLogin,
    userInfo,
}