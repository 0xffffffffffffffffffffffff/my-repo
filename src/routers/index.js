const Router = require('koa-router')

const router = new Router()

const user = require('./user')
const sysadmin = require('./sysadmin')
const secamdin = require('./secadmin')
const auditor = require('./auditor')
const { info } = require('../util/log4js')

router.use(async (ctx, next) => {
    // const userIP = ctx.request.headers['x-forwarded-for'] ||
    //     ctx.request.connection.remoteAddress ||
    //     ctx.request.socket.remoteAddress ||
    //     ctx.request.connection.socket.remoteAddress
    const userIP = ctx.request.socket.remoteAddress
    ctx.state.userIP = userIP

    await next()
})

router.use(async (ctx, next) => {
    if (Object.keys(ctx.request.query).length > 0) {
        info('query: ' + JSON.stringify(ctx.request.query))
    }
    if (Object.keys(ctx.request.params).length > 0) {
        info('params: ' + JSON.stringify(ctx.request.params))
    }
    if (Object.keys(ctx.request.body).length > 0) {
        info('body: ' + JSON.stringify(ctx.request.body))
    }
    info(`${ctx.method} ${ctx.url}`)
    const start = new Date()
    await next()
    const ms = new Date() - start
    info(`${ctx.state.useraccount ? ctx.state.useraccount : ''}(${ctx.state.userIP}) ${ctx.method} ${ctx.url} - ${ms}ms`)
})
router.use('/sfm/user', user.routes(), user.allowedMethods())
router.use('/sfm/sysadmin', sysadmin.routes(), sysadmin.allowedMethods())
router.use('/sfm/secadmin', secamdin.routes(), secamdin.allowedMethods())
router.use('/sfm/auditor', auditor.routes(), auditor.allowedMethods())


module.exports = router
