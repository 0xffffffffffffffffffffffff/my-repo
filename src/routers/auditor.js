const Router = require('koa-router')
const router = new Router()
const auditor = require('../controller/auditor')
const { authToken } = require('../middleware/jwt')

//系统管理-日志查看
router.get("/sysloglist", auditor.getSyslogList)
//系统管理-日志导出
router.get("/exportlog", auditor.exportSysLog)
//系统管理-修改密码
router.put("/updatepassword", authToken, auditor.updatePassword)


//url: `/sfm/auditor/sysloglist?index=${currentPage}&size=${pageSize}&admin_flag=${params}`


module.exports = router