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
    filepublish
} = require('../controller/user')
const { authToken } = require('../middleware/jwt')

router.get('/all', userAll)
router.get('/info', authToken, userInfo)
router.post('/login', userLogin)
router.post('/selectuserbycondition',selectbycondition)
router.get('/alldepart',depertall)
router.get('/allfile',fileall)
router.get('/allsendrecord',sendrecordall)
router.post('/checkpublishpermission',checkpublishpermission)
router.post('/filepublish',filepublish)
module.exports = router