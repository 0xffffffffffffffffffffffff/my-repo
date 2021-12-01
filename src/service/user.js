const User = require('../models/user')

const getUserAll = async function() {
    return await User.findAll()
}

const getUser = async function(useraccount, userpassword) {
    return  await User.findOne({where: {useraccount, userpassword}})
}

const getUserInfo = async function(useraccount) {
    return  await User.findOne({where: {useraccount}})
}

module.exports = {
    getUserAll,
    getUser,
    getUserInfo,
}