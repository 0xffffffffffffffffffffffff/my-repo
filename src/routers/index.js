const Router = require('koa-router')

const router = new Router()

const user = require('./user')
const sysadmin = require('./sysadmin')
const secamdin = require('./secadmin')
const auditor = require('./auditor')

router.get('/', (ctx) => {
    ctx.body = 'index'
})
router.use('/sfm/user', user.routes(), user.allowedMethods())
router.use('/sfm/sysadmin', sysadmin.routes(), sysadmin.allowedMethods())
router.use('/sfm/secadmin', secamdin.routes(), secamdin.allowedMethods())
router.use('/sfm/auditor', sysadmin.routes(), sysadmin.allowedMethods())


module.exports = router
