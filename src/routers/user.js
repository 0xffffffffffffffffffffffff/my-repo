const Router = require('koa-router')
const router = new Router()
const {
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
} = require('../controller/user')
const { authToken } = require('../middleware/jwt')

router.get('/all', userAll)
router.get('/info', authToken, userInfo)
router.post('/login', userLogin)
router.post('/selectuserbycondition',selectbycondition)
router.get('/alldepart',depertall)
router.get('/allfile',fileall)
router.get('/allsendrecord',sendrecordall)
router.post('/checkpublishpermission',checkpublishpermission)//检查发布权限
router.post('/filepublish',filepublish)// 文件发布
router.post('/waitpublishfilelist',waitpublishfilelist)
module.exports = router