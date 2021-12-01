const Router = require('koa-router')
const router = new Router()
const {
    userAll,
    userLogin,
    userInfo,
} = require('../controller/user')
const { authToken } = require('../middleware/jwt')

router.get('/all', userAll)
router.get('/info', authToken, userInfo)
router.post('/login', userLogin)


module.exports = router