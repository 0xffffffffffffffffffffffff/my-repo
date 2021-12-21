const Router = require('koa-router')
const router = new Router()

const user = require('./user')
const secamdin = require('./secadmin')
router.get('/',  (ctx) => {
    ctx.body = "index"
})
router.use('/sfm/user', user.routes(), user.allowedMethods())
router.use('/sfm/secadmin',secamdin.routes(),secamdin.allowedMethods())

module.exports = router
   