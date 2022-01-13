const { Model, where, Op } = require('sequelize/dist')
const User = require('../models/user')
const Department = require('../models/department')
const File = require('../models/file')
const Sendrecord = require('../models/sendrecord')
const Publishrecord = require('../models/publishrecord')
const random = require('string-random')
const getUserAll = async function() {
    return await User.findAll()
}

const getUser = async function(useraccount, userpassword) {
    return  await User.findOne({where: {useraccount, userpassword}})
}

const getUserInfo = async function(useraccount) {
    return  await User.findOne({where: {useraccount}})
}

const getUserInfoByCondition = async function(searchindex,searchsize,type,message) {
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
const getSendRecordAll = async function() {
    return await Sendrecord.findAll()
}
//获取发布权限，若有该部门发布权限则返回1否则为0
const getPublishPermission = async function(useraccount,id) {
    let userres= await User.findOne({where:{useraccount}})
    let publishlevel=userres.getDataValue("publishlevel")
    let departres = await Department.findOne({where:{id}})
    let departmentlevel = departres.getDataValue("departlevel")
    if(publishlevel<=departmentlevel)return 1;//值较小者为更高权限
    return 0;
}
const getUserIDByAccount = async function(useraccount) {
    let userres= await User.findOne({where:{useraccount}})
    return userres.getDataValue("id")
}

const getfileidbyfilename = async function(filename) {
    let fileres= await File.findOne({where:{filename}})
    return fileres.getDataValue("id")
}

const addFilePublishRecord = async function(useraccount,file_list,department_id) {
    //密级填充
    let maxcls="0"
    let status="0"
    for(let i=0;i<file_list.length;i++){
        let temp
        if(file_list[i].classification=="普通商密"){
            temp=1
        }else{
            if(file_list[i].classification=="核心商密"){
                temp=2
            }else{
                temp=0
            }
        }
        if(temp>maxcls){
            maxcls=temp
        }
    }
    let fileapproval=0
    //最高密级非0则填充“需审批”且审批状态为“未审批”
    if (maxcls>0){
        fileapproval="1"
        status="1"
    }

    //循环创建发布信息
    let userid = await getUserIDByAccount(useraccount)
    let cnt =1;
    for(let i=0;i<file_list.length;i++){
        let fileid=await getfileidbyfilename(file_list[i].filename)
        for(let j=0;j<department_id.length;j++){
            await Publishrecord.create({
                id: random(11,{letters:false}),
                userid: userid,
                fileid: fileid,
                publishdepartmentid: department_id[j],
                status: status,
                maxclassification: maxcls,
                fileapproval: fileapproval
            })
            cnt++;
        }
    }
    //需要改为链上的添加，id通过雪花id生成
    return "添加记录成功";
}

const getWaitPublishFileList = async function(useraccount,index,size) {
    let userid = await getUserIDByAccount(useraccount)
    Publishrecord.hasMany(File,{foreignKey: 'id',sourceKey: 'fileid'})//设置外键Publishrecord.fileid->File.id
    Publishrecord.hasMany(Department,{foreignKey: 'id',sourceKey: 'publishdepartmentid'})//设置外键Publishrecord.departmentid->Department.id
    result = await Publishrecord.findAndCountAll({
        where:{userid:userid,status:1},//查询条件：status为1为待审批
        include:[{//链接File与Department
            model:File,
            required:false
        },{
            model:Department,
            required:false
        }],
        offset:(index-1)*size,//设置分页
        limit:size
    })
    return result
}
const getPublishFileList = async function(useraccount,index,size) {
    let userid = await getUserIDByAccount(useraccount)
    Publishrecord.hasMany(File,{foreignKey: 'id',sourceKey: 'fileid'})//设置外键Publishrecord.fileid->File.id
    Publishrecord.hasMany(Department,{foreignKey: 'id',sourceKey: 'publishdepartmentid'})//设置外键Publishrecord.departmentid->Department.id
    result = await Publishrecord.findAndCountAll({
        where:{
            [Op.and]:[{userid:userid},{[Op.not]:{[Op.and]:[{status:1},{fileapproval:1}]}}]//查询条件：!((status=1)and(fileapproval=1))除去需审批且未审批的记录
        },
        include:[{
            model:File,
            required:false
        },{
            model:Department,
            required:false
        }],
        offset:(index-1)*size,
        limit:size
    })
    return result
}
module.exports = {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfoByCondition,
    getDepartAll,
    getFileAll,
    getSendRecordAll,
    getPublishPermission,
    addFilePublishRecord,
    getWaitPublishFileList,
    getPublishFileList
}