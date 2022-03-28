const Router = require('koa-router')

const router = new Router()
const user = require('../controller/user')
const { authToken } = require('../middleware/jwt')
const { globCheck } = require('../middleware/globcheck')

const { checkPermission } = require('../middleware/permission')
const { info } = require('../util/log4js')

router.use(async (ctx, next) => {
    const userIP = ctx.request.headers['x-forwarded-for'] ||
        ctx.request.connection.remoteAddress ||
        ctx.request.socket.remoteAddress ||
        ctx.request.connection.socket.remoteAddress
    ctx.state.userIP = userIP
    await next()
})

router.use(async (ctx, next) => {
    if (Object.keys(ctx.request.query).length > 0) {
        info('query: ' + JSON.stringify(ctx.request.query))
    }
    if (Object.keys(ctx.request.params).length > 0) {
        info('params: ' + JSON.stringify(ctx.request.params))
    }
    if (Object.keys(ctx.request.body).length > 0) {
        info('body: ' + JSON.stringify(ctx.request.body))
    }
    const start = new Date()
    await next()
    const ms = new Date() - start
    info(`${ctx.state.useraccount ? ctx.state.useraccount : ''}(${ctx.state.userIP}) ${ctx.method} ${ctx.url} - ${ms}ms`)
})

router.post('/login', user.userLogin)
router.post("/logout/:useraccount", authToken, user.userLogOut)
router.get('/info', authToken, user.userInfo)

// router.get('/all', user.userAll)
// router.get('/alldepart', depertall)
// router.get('/allfile', fileall)

// TODO
// router.put("/updatepassword", updatePassword) // 更改密码
// router.get("/addlog", addMenuLog)             // 用户菜单日志

router.get('/currentuser', authToken, user.getCurrentUser) // 获取登录用户信息

router.post("/getuserbycondition/:index/:size", authToken, user.getUsersByConditionPage) // 多条件查询用户
router.get("/alldepartmentlist", authToken, user.getAllDepartment)                       // 获取所有部门信息（递归）


router.get('/downloadfile', authToken, globCheck, user.mySpaceDownFile) // 文件下载

// //------------------我的空间（所有用户）------------------
router.post('/uploadmyspace', authToken, user.uploadMySpace) // 上传文件到我的空间 rpc参数待确认
router.post('/myspacelist/:index/:size', authToken, user.fileList) // 用户空间文件列表
// router.DELETE("/deletemyspacefile", deleteMySpaceFile) // 删除发送记录

// //------------------发送文件（所有用户）------------------
router.post('/filesend', authToken, checkPermission, user.fileSend) // 多文件文件发送 
router.post('/waitsendfilelist/:index/:size', authToken, user.waitSendFileList) // 等待发送列表（正在审核中的文件发送列表）
router.post('/sendfilelist/:index/:size', authToken, user.sendFileList) // 文件发送列表（已经发送的文件）
router.post('/recesendfilelist/:index/:size', authToken, user.receSendFileList) // 收到的文件列表（收到的文件）

// //------------------发布文件(部门管理员)------------------
router.get('/checkpublishpermission', authToken, user.checkPublishPermission) // 检查发布权限
router.post('/filepublish', authToken, user.filePublish) // 文件发布 

router.post('/waitpublishfilelist/:index/:size', authToken, user.waitPublishFileList) // 等待发布列表（正在审核中的文件发布列表）
router.post('/publishfilelist/:index/:size', authToken, user.publishFileList) // 文件发布列表(已发布的文件列表)

router.post('/receallpubfilelist/:index/:size', authToken, user.receAllPublishFileList) // 文件接收发布全体部门列表(准备弃用)
router.post('/recepubfilelist/:index/:size', authToken, user.recePublishFileList) // 文件接收发布部门列表

// //------------------审核文件（领导）------------------
router.post("/approval/sendfilelist/:index/:size", authToken, user.approvalSendFilelist)       // 文件发送审批列表
router.post('/approval/publishfilelist/:index/:size', authToken, user.approvalPublishFilelist) // 文件发布审批列表
router.post("/approval/sendfile", authToken, user.approvalSendFile)                            // 文件发送审批
router.post("/approval/publishfile", authToken, user.approvalPublishFile)                      // 文件发布审批

router.get('/allsendrecord', user.sendRecordAll)
module.exports = router
