const Router = require('koa-router')
const router = new Router()
const secadmin = require('../controller/secadmin')
const { authToken } = require('../middleware/jwt')

//系统管理-日志查看
router.get("/sysloglist", secadmin.getSyslogList)
//系统管理-日志导出
router.get("/exportlog", secadmin.exportSysLog)
//系统管理-修改密码
router.put("/updatepassword", authToken, secadmin.updatePassword)


//用户管理-用户信息查找
router.post("/getallusers2/:index/:size",authToken, secadmin.getUsersByConditionPage)


//用户管理-权限设置（更改用户空间）
router.put("/updateuser", secadmin.updateUsersInfo)
//用户管理-权限设置（重置密码）
router.put("/resetpassword", authToken, secadmin.resetUserPassword)


//用户管理-权限设置（设置用户类型-是否为管理员-是）
router.put("/allocatedepartadmin", secadmin.allocateDepartAdmin)
//用户管理-权限设置（设置用户类型-是否为管理员-否）
router.put("/deletedepartadmin", secadmin.deleteDepartAdmin) 
//用户管理-权限设置（设置用户类型-是否为领导-是）
router.put("/allocatedepartleader", authToken, secadmin.allocateDepartAdmin)
//用户管理-权限设置（设置用户类型-是否为领导-否）
router.put("/deletedepartleader", secadmin.deleteDepartAdmin)
//用户管理-权限设置（设置用户类型-发布权限）                   
router.post("/adminpublishlevel", secadmin.adminPublishLevelSetting)


//用户管理-系统策略（查看：发送文件设置）
router.get("/getglobalconfig", secadmin.getGlobalConfig)
//用户管理-系统策略（更改：发送文件设置）
router.put("/filesendsetting", secadmin.userFileSendSetting)
//用户管理-系统策略（显示部门列表）
router.get("/alldepartmentlist", authToken, secadmin.getAllDepartment)
//用户管理-系统策略（部门/群组文件设置-选择部门）
router.get("/getdepartfilesetting/:department_id", secadmin.getDepartmentFileSetting)
//用户管理-系统策略（部门/群组文件设置-用户可发布文件/用户可查看文件）
//router.put("/departfilesetting", secadmin.departmentFileSetting)


//用户管理-用户策略（查看用户权限）
// router.post("/getuserpermission/:index/:size", secadmin.getPartPermissionPage)
//用户管理-用户策略（设置-用户可发送文件等4个权限-允许）
// router.post("/forbiddenonepermission", secadmin.forbiddenOnePermission)
//用户管理-用户策略（设置-用户可发送文件等4个权限-禁止）
// router.DELETE("/permitonepermission", secadmin.permitOnePermission)


//用户管理-管理员ip绑定（查看）
router.get("/adminiplist", secadmin.adminIPList)
//用户管理-管理员ip绑定（更改）
router.put("/updateadminip", secadmin.updateAdminIP)


//用户管理-认证设置（查看）
router.get("/getuserconfig", secadmin.getGlobalConfig)
//用户管理-认证设置（更改）
router.put("/updateuserconfig", secadmin.updateGlobalConfig)


//用户管理-解除用户锁定（查询所有被锁定的用户）
router.get("/getexceptionuser/:index/:size", secadmin.getAllExceptionUsers)
//用户管理-解除用户锁定（解除指定用户的锁定）
router.put("/removeexceptionuser/:user_account", secadmin.removeExceptionUser)


module.exports = router
