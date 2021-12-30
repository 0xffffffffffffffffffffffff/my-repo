const {
    updateUserPassword,
} = require('../service/secamdin')

const updatePassword = async function (ctx) {
    const { useraccount, newpassword } = ctx.request.body
    const u = await updateUserPassword(useraccount, newpassword)
    console.log(u)
    if (u != null) {
        ctx.body = 'update succeed.\n'
    } else {
        ctx.body = 'update failed.\n'
    }
}

module.exports = {
    updatePassword,
}
