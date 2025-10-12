const random = require('string-random')
const ipfsAPI = require('ipfs-api')
const moment = require('moment')
const { Sequelize, DataTypes, DATE } = require('sequelize')
const rpc = require('../rpc/rpc')
const util = require('../util/time')
// 读取配置文件，获取ipfs字段
const { getYamlConfig} = require('../util/config')
const ipfsConfig = getYamlConfig().ipfs
const ipfs = ipfsAPI(ipfsConfig)
const fs = require('fs')
const File = require('../models/file')
const User = require('../models/user')

const {
    getTimeInfo
} = require('../util/time')
// select functions
const getFileAll = async function () {
    return await File.findAll()
}

const getFileIdByFileName = async function (filename) {
    const fileres = await File.findOne({ where: { filename } })
    return fileres.getDataValue('id')
}

const getFileByHashAndFileNameAndUserID = async function (ipfshash, filename, userid) {
    const res = await File.findOne({ where: { ipfshash, filename, userid } })
    return res.getDataValue('id')
}

const getFileByFileNameAndUserID = async function (userid, filename, index, size) {
    let like = '%' + filename.split('').join('%') + '%'
    const Op = Sequelize.Op;
    const res = await File.findAndCountAll({
        where: {
            filename: { [Op.like]: like },
            userid,
            dat: ''
        },
        order:[
            ['cat','DESC']
        ],
        offset: (index - 1) * size,
        limit: size,
        raw: true // 不使用嵌套
    })
    return res
}

const getFileByFileID = async function (id) {
    return await File.findOne({ where: { id } })
}

const getFilesByUserIDAndFileID = async function (id, userid) {
    const res = await File.findOne({ where: { id, userid } })
    return res.getDataValue('id')
}

const getFilesByUserIDAndHash = async function (userid, ipfshash) {
    const fileres = await File.findOne({ where: { userid, ipfshash } })
    return fileres.getDataValue('id')
}
const getFilesKeyByUserIDAndHash = async function (userid, ipfshash) {
    const fileres = await File.findOne({ where: { userid, ipfshash } })
    return fileres.getDataValue('filekey')
}



const getFileSizeByFileid = async function (id) {
    const fileres = await File.findOne({ where: { id } })
    return fileres.getDataValue('size')
}

const getFilekeyByFileid = async function (id) {
    const fileres = await File.findOne({ where: { id } })
    return fileres.getDataValue('filekey')
}
const getFilesPageByUserID = async function (userid, index, size) {
    // todo 分页查询
    const res = await File.findAndCountAll({
        where: {
            userid,
            dat:''
        } ,
        order:[
            ['cat','DESC']
        ],
        offset: (index - 1) * size,
        limit: size,
        raw: true // 不使用嵌套
    })
    return res
}

const getFilesPageByFileName = async function (filename) {
    // todo 分页查询
    const res = await File.findAll({ where: { filename } })
    return res
}

//insert functions
const insertFileByUserID = async function (userid, filename, classification, ipfshash, size) {
    let id = Number(random(11, { letters: false }))
    let time = await util.getTimeInfo()
    await rpc.insertFileData(id, time, time, "", ipfshash, userid, filename, size, "", time, classification, -1, "", "", "", "", -1,"","false")
}

const insertEncryptedFileByUserID = async function (userid, filename, classification, ipfshash, size, filekey, iv) {
    let id = Number(random(11, { letters: false }))
    let time = await util.getTimeInfo()
    await rpc.insertFileData(id, time, time, "", ipfshash, userid, filename, size, "", time, classification, -1, "", "", "", "", -1,filekey,iv)
}

// //sqlite版本
// const insertFileByUserID = async function (userid, filename, classification, ipfshash, size) {
//     return await File.create({
//         id: random(11, { letters: false }),
//         userid,
//         filename,
//         classification,
//         ipfshash,
//         size,
//         uploaddate: moment(Date.now()).format('YYYY-MM-DD HH:mm:ss'),
//     })
// }

const downIpfs = async function (hashStr, getPath) {
    return new Promise((resolve, reject) => {
        ipfs.get(hashStr, async (err, result) => {
            if (err) {
                console.log('err', err)
                reject(err)
            }
            console.log(result);  //注意：调用get方法时回调函数中的参数是一个数组形式 内容在content中
            //fs.writeFileSync(getPath,result[0].content);
            console.log('file: ' + getPath);
            //写入文件
            try {
                if (result && result[0]) {
                    resolve(result[0].content)
                }
            } catch (error) {
                console.log('error', error)
                reject(error)
            }
        })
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

//删除文件（仅更新deletedat字段）
const deleteFile = async function (fileid, userid, user_space, file_size) {
    try{
    let dat = await getTimeInfo()
    const fresult = await File.findAll({
        where: { id:fileid} // 查询条件：fileid
    })
    if(fresult[0].version!=1){
        rpc.updateFileData(fileid, '', '', dat, '', -1, '', '', '', '', '', -1, '', '', '', '', -1)
        await updateSpace(userid, parseInt(user_space) + parseInt(file_size))
        return "浅删除成功"
    }
    else{
        rpc.updateFileData(fileid, '', '', dat, '', -1, '', '', '', '', '', -1, '', '', '', '', -1)
        return "文件已被浅删除"
    }
    }catch(error){
        console.error('深度删除错误: ', error);
    }
}

const ShallowdeleteFile = async function (fileid, userid, user_space, file_size) {
    try{
        let dat = await getTimeInfo()
        const fresult = await File.findAll({
            where: { id:fileid} // 查询条件：fileid
        })
        if(fresult[0].version!=1){
            rpc.updateFileData(fileid, '', '', '', '', -1, '', '', '', '', '', 1, '', '', '', '', -1)
            await updateSpace(userid, parseInt(user_space) + parseInt(file_size))
            return "浅删除成功"
        }
        else{
            return "文件已被浅删除"
        }
    }catch(error){
        console.error('浅删除错误: ', error);
    }
}

const updateSpace = async function (userid, userspace) {
    try{
        let uat = await getTimeInfo()
        rpc.updateUserData(userid, "", "", "", "", -1, "", "", "", -1, -1, "", userspace, -1, -1, "", "", uat, "", "", "", "")
    }catch(error){
        console.error('更新用户空间错误: ', error);
    }
}

module.exports = {
    getFileAll,
    getFileIdByFileName,
    getFileByHashAndFileNameAndUserID,
    getFileByFileNameAndUserID,
    getFilesByUserIDAndHash,
    getFilesByUserIDAndFileID,
    getFileByFileID,
    getFilesPageByUserID,
    insertFileByUserID,
    insertEncryptedFileByUserID,
    downIpfs,
    getFilesInfoByConditionPage,
    getFilesPageByFileName,
    deleteFile,
    ShallowdeleteFile,
    updateSpace,
    getFileSizeByFileid,
    getFilekeyByFileid,
    getFilesKeyByUserIDAndHash,
}
