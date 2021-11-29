const Router = require('koa-router')
const router = new Router()

const user = require('./user')

router.get('/',  (ctx) => {
    ctx.body = "index"
})
router.use('/user', user.routes(), user.allowedMethods())

module.exports = router
