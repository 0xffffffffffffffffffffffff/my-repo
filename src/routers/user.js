const Router = require('koa-router')
const router = new Router()
const {
    userAll,
    userLogin
} = require('../controller/user')

router.get('/all', userAll)

router.post('/login', userLogin)

module.exports = router