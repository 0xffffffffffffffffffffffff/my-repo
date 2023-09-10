const { error } = require('../util/log4js')
const catchError = async (ctx, next) => {
    try {
        await next()
    } catch (e) {
        error(e)
    }
}
module.exports = catchError