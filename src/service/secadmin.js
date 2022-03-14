const User = require('../models/user')

const updateUserPassword = async function (useraccount, newpassword) {
    console.log(useraccount)
    console.log(newpassword)
    return await User.update({ userpassword: newpassword }, {
        where: {
            useraccount,
        },
    })
}



module.exports = {
    updateUserPassword,
}
