const Router = require('koa-router')
const router = new Router()
const {
    updatePassword,
    selectByCondition,
} = require('../controller/secadmin')

router.post('/updatepassword',updatePassword)
router.post('/selectByCondition',selectByCondition)
module.exports = router