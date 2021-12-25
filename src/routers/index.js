const Router = require('koa-router')
const router = new Router()

const user = require('./user')

const sysadmin = require('./sysadmin')

router.get('/',  (ctx) => {
    ctx.body = "index"
})
router.use('/sfm/user', user.routes(), user.allowedMethods())

router.use('/sfm/sysadmin', sysadmin.routes(), sysadmin.allowedMethods())

module.exports = router
