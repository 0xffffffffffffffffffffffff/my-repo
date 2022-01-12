const File = require('../models/file')

const getFileAll = async function () {
    return await File.findAll()
}

const insertFileByUserID = async function () {
    // TODO
    return await File.findAll()
}

module.exports = {
    getFileAll,
}
