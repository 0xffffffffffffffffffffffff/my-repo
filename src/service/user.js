const { Model, where } = require('sequelize/dist')
const User = require('../models/user')
const Department = require('../models/department')
const File = require('../models/file')
const Sendrecord = require('../models/sendrecord')
const getUserAll = async function() {
    return await User.findAll()
}

const getUser = async function(useraccount, userpassword) {
    return  await User.findOne({where: {useraccount, userpassword}})
}

const getUserInfo = async function(useraccount) {
    return  await User.findOne({where: {useraccount}})
}

const getUserInfobycondition = async function(searchindex,searchsize,type,message) {
    var result 
    if(type==0){    
        result =  await User.findAndCountAll({
            offset:(searchindex-1)*searchsize,
            limit:searchsize
        })
    }
    if(type==1){    
        result =  await User.findAndCountAll({
            where:{username:message},
            offset:(searchindex-1)*searchsize,
            limit:searchsize
        })
    }
    if(type==2){    
        result =  await User.findAndCountAll({
            where:{departmentid:message},
            offset:(searchindex-1)*searchsize,
            limit:searchsize
        })
    }
    if(type==3){    
        result =  await User.findAndCountAll({
            where:{useraccount:message},
            offset:(searchindex-1)*searchsize,
            limit:searchsize
        })
    }
    return result
}

const getDepartAll = async function() {
    return await Department.findAll()
}
const getFileAll = async function() {
    return await File.findAll()
}
const getsendrecordAll = async function() {
    return await Sendrecord.findAll()
}
const getpublishpermission = async function(useraccount,id) {
    let userres= await User.findOne({where:{useraccount}})
    let publishlevel=userres.getDataValue("publishlevel")
    let departres = await Department.findOne({where:{id}}) 
    let departmentlevel = departres.getDataValue("departlevel")
    if(publishlevel<=departmentlevel)return 1;
    return 0;
}
module.exports = {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfobycondition,
    getDepartAll,
    getFileAll,
    getsendrecordAll,
    getpublishpermission
}