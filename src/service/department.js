const Department = require('../models/department')

const getDepartAll = async function () {
    return await Department.findAll()
}

module.exports = {
    getDepartAll,
}
