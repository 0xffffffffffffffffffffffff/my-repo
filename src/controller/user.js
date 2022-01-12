const jwt = require('../middleware/jwt')
const {
    getUserAll,
    getUser,
    getUserInfo,
    getUserInfobycondition,
    getDepartAll,
    getFileAll,
    getsendrecordAll,
    getpublishpermission,
    addfilepublishrecord,
    getwaitpublishfilelist
} = require('../service/user')

const userAll = async function(ctx) {
    ctx.body = await getUserAll()
}

const userLogin = async function(ctx) {
    let body = ctx.request.body
    let {useraccount, userpassword} = ctx.request.body
    const u = await getUser(useraccount, userpassword)
    console.log(u)
    if (u != null) {
        const token = jwt.setToken(useraccount)
        ctx.body = token + '\n'
    } else {
        ctx.body = 'login failed.\n'
    }
}

const userInfo = async function(ctx) {
    let useraccount = ctx.state.useraccount
    const { username } = await getUserInfo(useraccount)
    ctx.body = username 
}

const selectbycondition = async function(ctx) {
    let {index,size,searchname,searchdepart,searchaccount} = ctx.request.body
    //筛选条件
    let type=0
    var message=["",searchname,searchdepart,searchaccount];
    if(searchname!=""){type=1}
    if(searchdepart!=""){type=2}
    if(searchaccount!=""){type=3}
    console.log(index,size,searchname,searchdepart,searchaccount)
    ctx.body = await getUserInfobycondition(index,size,type,message[type])
}
const depertall = async function(ctx) {
    ctx.body = await getDepartAll()
}
const fileall = async function(ctx) {
    ctx.body = await getFileAll()
}
const sendrecordall = async function(ctx) {
    ctx.body = await getsendrecordAll()
}
const checkpublishpermission = async function(ctx) {
    let {useraccount,departmentID} = ctx.request.body
    result = await getpublishpermission(useraccount,departmentID)
    if(result==0){
        ctx.body= '无该部门发布权限'
    }else{
        ctx.body= '成功获取该部门发布权限'
    }
}
const filepublish = async function(ctx) {
    let body = ctx.request.body//绑定参数
    //判断发布权限
    for(let i=0;i<body.department_id.length;i++){
        let temp=await getpublishpermission(body.useraccount,body.department_id[i])
        if(temp==0){
            ctx.body ='权限错误'
            return
        }
    }
    console.log("权限检查通过")

    //新增发布记录
    ctx.body = await addfilepublishrecord(body.useraccount,body.file_list,body.department_id)
}

const waitpublishfilelist = async function(ctx) {
    let body = ctx.request.body//绑定参数
    return await getwaitpublishfilelist(body.useraccount,body.index,body.size)
}
module.exports = {
    userAll,
    userLogin,
    userInfo,
    selectbycondition,
    depertall,
    fileall,
    sendrecordall,
    checkpublishpermission,
    filepublish,
    waitpublishfilelist
}