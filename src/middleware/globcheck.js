const {
    getAllGlobalConfig
} = require('../service/globalconfig')

const {
    getUserByAccount
} = require('../service/user')

const {
    getDepartmentByID
} = require('../service/department')




const globCheck = async (ctx, next) => {
    const { useraccount } = ctx.state
    console.log("账号1", useraccount)
    //await checkDepartmentPermission(useraccount)
    let url = ctx.request.url

    let sendfile = url.indexOf("filesend") != -1
    let downloadfile = url.indexOf("downloadfile") != -1
    let publishfile = url.indexOf("filepublish") != -1
    //获取全局配置表config表中的usersf和userrf字段
    const array = await checkGlobPermission()
    let send_permission = array.user_send_file
    let download_permission = array.user_receive_file
    //获取部门表中的usersendfile字段
    let publish_permission = await checkDepartmentPermission(useraccount)

    if (sendfile == true) {
        if (send_permission == false) {
            ctx.body = {
                message: "对不起，您没有该接口访问权限，请联系安全员",
                statusCode: 403
            }
            return
        }
    } else if (downloadfile == true) {
        if (download_permission == false) {
            ctx.body = {
                message: "对不起，您没有该接口访问权限，请联系安全员",
                statusCode: 403
            }
            return

        }

    } else if (publishfile == true) {
        if (publish_permission == false) {
            ctx.body = {
                message: "对不起，您没有该接口访问权限，请联系安全员",
                statusCode: 403
            }
            return
        }

    }
    await next()

    
    

}

const checkGlobPermission = async function(){
    //await checkDepartmentPermission()
    let query = {}
    //获取config表数据（只有一条）
    const info = await getAllGlobalConfig()
    //usersf为用户可发送文件字段 //open为允许，close为禁止
    let user_send_file = info[0].usersf

    //userrf为用户可下载文件字段 //open为允许，close为禁止
    let user_receive_file = info[0].userrf

    if (user_send_file == 'open'){
        query.user_send_file = true
    }else{
        query.user_send_file = false
    }

    if (user_receive_file == 'open'){
        query.user_receive_file = true
    }else{
        query.user_receive_file = false
    }
    return query
    
}

const checkDepartmentPermission = async function(useraccount){

    const user = await getUserByAccount(useraccount)
    const department = await getDepartmentByID(user.departmentid)

    if (department.usersendfile != 'open'){
        console.log("bbbbbbb")
        return false
    }else{
        return true
    }
        
}



module.exports = {
    globCheck
}