const File = require('../models/file')
const random = require('string-random')
const ipfsAPI = require('ipfs-api')

const ipfs = ipfsAPI({ host: 'localhost', port: '5001', protocol: 'http' })
const fs = require('fs')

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

const getFilesByUserIDAndHash = async function (userid, ipfshash) {
    const fileres = await File.findOne({ where: { userid, ipfshash } })
    return fileres.getDataValue('id')
}

const getFileByFileID = async function (id) {
    return await File.findOne({ where: { id } })
}

const downIpfs = async function (hash, getPath) {
    ipfs.get(hash, async (err, result) => {
        if (err) throw err
        console.log(result) // 注意：调用get方法时回调函数中的参数是一个数组形式 内容在content中
        fs.writeFileSync(getPath, result[0].content)
        console.log(`file: ${getPath}`)
        console.log('从ipfs中下载文件成功!')
    })
}

const getFilesInfoByConditionPage = async function (searchindex, searchsize, type, message) {
    let result
    if (type === 0) {
        result = await User.findAndCountAll({
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }
    if (type === 1) {
        result = await User.findAndCountAll({
            where: { username: message },
            offset: (searchindex - 1) * searchsize,
            limit: searchsize,
        })
    }   
    return result
}

module.exports = {
    getFileAll,
    insertFileByUserID,
    getFileIdByFileName,
    getFileByFileID,
    downIpfs,
    getFilesInfoByConditionPage,
}
