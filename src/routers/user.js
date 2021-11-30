const Router = require('koa-router')
const router = new Router()
const User = require('../models/user')
const jwt = require('../utils/jwt')

async function userAll() {
    return await User.findAll()
}

router.get('/all', async (ctx) => {
    let users = await userAll()
    ctx.body = users
})

router.post('/login', async (ctx) => {
    let body = ctx.request.body
    let {useraccount, userpassword} = ctx.request.body
    const u = await User.findOne({where: {useraccount, userpassword}})
    console.log(u)
    if (u != null) {
        const token = jwt.setToken(useraccount)
        ctx.body = token + '\n'
    } else {
        ctx.body = 'login failed.\n'
    }
})


module.exports = router