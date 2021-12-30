const Router = require('koa-router')

const router = new Router()
const {
    addUserInfo,
    updateUsersInfo,
    DeleteUserInfo,
} = require('../controller/sysadmin')

// const { authToken } = require('../middleware/jwt')

router.post('/adduser', addUserInfo)

router.post('/updateuser', updateUsersInfo)

router.delete('/deleteuser', DeleteUserInfo)

module.exports = router
