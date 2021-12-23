const Router = require('koa-router')
const router = new Router()
const {
    userAll,
    userLogin,
    userInfo,
    selectbycondition
} = require('../controller/user')
const { authToken } = require('../middleware/jwt')

router.get('/all', userAll)
router.get('/info', authToken, userInfo)
router.post('/login', userLogin)
router.post('/selectbycondition',selectbycondition)

module.exports = router