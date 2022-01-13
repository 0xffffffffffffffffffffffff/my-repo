const Router = require('koa-router')

const router = new Router()
const {
    userAll,
    userLogin,
    userInfo,
    selectByCondition,
    getCurrentUser,
    sendRecordAll,
    checkPublishPermission,
    filePublish,
    uploadMySpace,
    waitPublishFileList,
    publishFileList
    mySpaceDownFile,
} = require('../controller/user')
const { authToken } = require('../middleware/jwt')

router.get('/all', userAll)
router.get('/info', authToken, userInfo)
router.post('/login', userLogin)
router.post('/selectuserbycondition', selectByCondition)
// router.get('/alldepart', depertall)
// router.get('/allfile', fileall)

// TODO

// router.put("/updatepassword", updatePassword) // 更改密码
// router.get("/addlog", addMenuLog)             // 用户菜单日志

router.get('/currentuser', authToken, getCurrentUser) // 获取登录用户信息
// router.post("/getuserbycondition/:index/:size", getUsersByConditionPage) // 多添加查询用户
// router.get("/alldepartmentlist", getAllDepartment)                       // 获取所有部门信息（递归）

router.get("/downloadfile", mySpaceDownFile) // 文件下载

// //------------------我的空间（所有用户）------------------
router.post('/uploadmyspace', uploadMySpace) // 上传文件到我的空间
// router.post("/myspacelist/:index/:size", fileList)     // 用户空间文件列表
// router.DELETE("/deletemyspacefile", deleteMySpaceFile) // 删除发送记录

// //------------------发送文件（所有用户）------------------
// router.post("/filesend", fileSend)                              // 多文件文件发送
// router.post("/waitsendfilelist/:index/:size", waitingFileList)  // 等待发送列表（正在审核中的文件发送列表）
// router.post("/sendfilelist/:index/:size", sendFileList)         // 文件发送列表（已经发送的文件）
// router.post("/recesendfilelist/:index/:size", recesendFileList) // 收到的文件列表（收到的文件）

// //------------------发布文件(部门管理员)------------------
router.post("/checkpublishpermission", checkPublishPermission) // 检查发布权限
router.post("/filePublish", filePublish)                      // 文件发布

router.post("/waitpublishfilelist/:index/:size", waitPublishFileList)  // 等待发布列表（正在审核中的文件发布列表）
router.post("/publishfilelist/:index/:size", publishFileList)          // 文件发布列表(已发布的文件列表)

// router.post("/receallpubfilelist/:index/:size", receAllPublishFileList) // 文件接收发布全体部门列表
// router.post("/recepubfilelist/:index/:size", recePublishFileList)       // 文件接收发布部门列表

// //------------------审核文件（领导）------------------
// router.post("/approval/sendfilelist/:index/:size", approvalSendFilelist)       // 文件发送审批列表
// router.post("/approval/publishfilelist/:index/:size", approvalPublishFilelist) // 文件发布审批列表
// router.post("/approval/sendfile", approvalSendFile)                            // 文件发送审批
// router.post("/approval/publishfile", approvalPublishFile)                      // 文件发布审批

// router.get('/alldepart', depertall)
// router.get('/allfile', fileall)
router.get('/allsendrecord', sendRecordAll)
module.exports = router
