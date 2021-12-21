const {
    updateUserPassword
} = require('../service/secamdin')


const updatePassword = async function(ctx) {
    let {useraccount, newpassword} = ctx.request.body
    const u = await updateUserPassword(useraccount,newpassword)
    console.log(u)
    if (u != null) {
        ctx.body = 'update succeed.\n'
    } else {
        ctx.body = 'update failed.\n'
    }
}

const selectByCondition = async function(ctx) {
    let useraccount = ctx.state.useraccount
    let newpassword = ctx.state.newpassword
    const u = await updateUserPassword(useraccount,newpassword)
    console.log(u)
    if (u != null) {
        ctx.body = 'update succeed.\n'
    } else {
        ctx.body = 'update failed.\n'
    }
}

module.exports = {
    updatePassword,
    selectByCondition
}