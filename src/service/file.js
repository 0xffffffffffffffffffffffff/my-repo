const File = require('../models/file')
const ipfsAPI = require('ipfs-api');
const ipfs = ipfsAPI({host: 'localhost', port: '5001', protocol: 'http'});
const fs = require('fs');

const getFileAll = async function () {
    return await File.findAll()
}

const insertFileByUserID = async function () {
    // TODO
    return await File.findAll()
}

const getFileByFileID = async function (id){
    
    return await File.findOne({ where: { id } })
    
}

const downipfs = async function (hash, getPath){
    ipfs.get(hash,async (err,result)=>{
        if(err) throw err;
        console.log(result);  //注意：调用get方法时回调函数中的参数是一个数组形式 内容在content中
        fs.writeFileSync(getPath,result[0].content);
        console.log('file: ' + getPath);
        console.log('从ipfs中下载文件成功!')    
      })

}

module.exports = {
    getFileAll,
    getFileByFileID,
    downipfs,
}
