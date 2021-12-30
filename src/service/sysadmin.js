const User = require('../models/user')

const addUser = async function (id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    return await User.create({
        id,
        username,
        useraccount,
        userpassword,
        userorder,
        departmentid,
        userconfidentiality,
        userip,
    })
}

const updateUser = async function (id, username, useraccount, userpassword, userorder, departmentid, userconfidentiality, userip) {
    User.findOne({ where: { id } }).then((user) => user.update({
        id,
        username,
        useraccount,
        userpassword,
        userorder,
        departmentid,
        userconfidentiality,
        userip,

    }))
}

const deleteUser = async function (id) {
    return await User.destroy({ where: { id } }).then((result) => {
        console.log('delete success')
    }).catch((err) => {
        console.log(`delete data err: ${err}`)
    })
}

module.exports = {
    addUser,
    updateUser,
    deleteUser,
}
