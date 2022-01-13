const File = require('../models/file')
const random = require('string-random')

const getFileAll = async function () {
    return await File.findAll()
}

const getFileIdByFileName = async function (filename) {
    const fileres = await File.findOne({ where: { filename } })
    return fileres.getDataValue('id')
}

const insertFileByUserID = async function (userid, filename, classification, size) {
    return await File.create({
        id: random(11, { letters: false }),
        userid,
        filename,
        classification,
        size,
    })
}

module.exports = {
    getFileAll,
    insertFileByUserID,
    getFileIdByFileName,
}
