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
    ctx.body = {
        "data": {
            "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2FjY291bnQiOiIzMjAxMDQxOTk3MTEyNzI4MTkiLCJ1c2VyX2lkIjoiNGQ0Mzc5NmMtZWViMy00ZWZmLWIzODYtOTM3ODRkNjZkNmEwIiwiZXhwIjoxNjIzOTAxNzI0LCJpc3MiOiJteS1wcm9qZWN0In0.1N_UxYx6w7-IYjK3r0G3zJFaBur3t4EAxiwJAFk4UdY"
        },
        "statusCode": 200
    }
})

module.exports = router