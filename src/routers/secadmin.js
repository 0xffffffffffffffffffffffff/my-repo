const Router = require('koa-router')

const router = new Router()
const {
    updatePassword,
    selectByCondition,
} = require('../controller/secadmin')

router.post('/updatepassword', updatePassword)



module.exports = router
