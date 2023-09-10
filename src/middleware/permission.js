const casbin = require('casbin')
const CasbinRpcAdapter = require('../util/adapter')
const path = require('path')
const modelPath = path.join(__dirname, '../../rbac_model.conf')
const Enforcer = require('../service/enforcer')
const checkPermission = async (ctx, next) => {
    const { useraccount } = ctx.state
    const enforcer = await Enforcer.getEnforcer()

    // const enforcer = await casbin.newEnforcer(modelPath, new CasbinRpcAdapter())
    // await enforcer.loadPolicy()
    let userPolicy = await enforcer.getFilteredPolicy(0, useraccount)
    console.log('userPolicy', userPolicy)
    let url = ctx.path
    //去掉收到的发布文件路径中的index和size
    let receiveFile = url.indexOf('recepubfilelist') != -1
    if (receiveFile){
        url = '/sfm/user/recepubfilelist'
    }
    
    let checked = await enforcer.enforce(useraccount, url, ctx.method)
    console.log('check permission', useraccount, url, ctx.method, checked)
    if (checked) {
        await next()
    } else {
        ctx.body = {
            message: '没有权限',
            statusCode: 403,
        }
    }
}

module.exports = {
    checkPermission,
}

