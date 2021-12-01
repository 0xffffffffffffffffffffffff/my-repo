const jwt = require('jsonwebtoken')
const signkey = 'backend_sfm_CJ1c2VyX2lkIjoiNGQ0Mzc5'

const setToken = (useraccount) => {
    return jwt.sign({
        useraccount
    }, signkey, { expiresIn: '7d' })
}

const authToken = async (ctx, next) => {
    const {authorization} = ctx.request.header
    const token = jwt.verify(authorization, signkey)
    ctx.state.useraccount = token.useraccount
    await next()
}

module.exports = {
    setToken,
    authToken,
}