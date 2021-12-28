const jwt = require('jsonwebtoken')
const signkey = 'backend_sfm_CJ1c2VyX2lkIjoiNGQ0Mzc5'

const setToken = (userid, useraccount) => {
    return jwt.sign({
        userid,
        useraccount
    }, signkey, { expiresIn: '7d' })
}

const authToken = async (ctx, next) => {
    const {authorization} = ctx.request.header
    const token = jwt.verify(authorization, signkey)
    ctx.state.useraccount = token.useraccount
    ctx.state.userid = token.userid
    await next()
}

module.exports = {
    setToken,
    authToken,
}