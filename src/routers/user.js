const Router = require('koa-router')
const router = new Router()
const User = require('../models/user')

async function userAll() {
    return await User.findAll()
}

router.get('/all', async (ctx) => {
    let users = await userAll()
    ctx.body = users
})

router.post('/login', async (ctx) => {
    let body = ctx.request.body
    console.log(body)
})

module.exports = router