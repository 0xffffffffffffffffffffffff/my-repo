const log4js =  require('../util/log4js')
const logger = async (ctx, next) => {
    log4js.info(`get: ${JSON.stringify(ctx.request.query)}`)
    log4js.info(`params: ${JSON.stringify(ctx.request.body)}`)
    const start = new Date()
    await next()
    const ms = new Date() - start
    console.log(`${ctx.method} ${ctx.url} - ${ms}ms`)
}
module.exports = logger