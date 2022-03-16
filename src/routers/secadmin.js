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


//用户管理-解除用户锁定（查询所有被锁定的用户）
router.get("/getexceptionuser/:index/:size", secadmin.getAllExceptionUsers)
//用户管理-解除用户锁定（解除指定用户的锁定）
router.put("/removeexceptionuser/:user_account", secadmin.removeExceptionUser)



// //部门管理员设置 设置部门名称，部门管理员，分配管理员 部门、快速查找、人员选择、已有管理员

router.get("/alldepartmentlist", authToken, secadmin.getAllDepartment) // 查询部门信息，以递归的形式返回（包括一级部门）

//用户管理-权限设置（设置用户类型-是否为管理员-是）
router.put("/allocatedepartadmin", secadmin.allocateDepartAdmin)
//用户管理-权限设置（设置用户类型-是否为管理员-否）
router.put("/deletedepartadmin", secadmin.deleteDepartAdmin) 
//用户管理-权限设置（设置用户类型-是否为领导-是）
router.put("/allocatedepartleader", authToken, secadmin.allocateDepartAdmin)
//用户管理-权限设置（设置用户类型-是否为领导-否）
router.put("/deletedepartleader", secadmin.deleteDepartAdmin)                        
router.post("/adminpublishlevel", secadmin.adminPublishLevelSetting)                 // 管理员发布等级设置




//用户管理-系统策略（更改发送文件设置）
router.put("/filesendsetting", secadmin.userFileSendSetting)

// // get department user file setting
router.get("/getdepartfilesetting/:department_id", secadmin.getDepartmentFileSetting)
// //department user file setting
//router.put("/departfilesetting", secadmin.departmentFileSetting)

// // part strategy: get all user permission info
// router.post("/getuserpermission/:index/:size", secadmin.getPartPermissionPage)
// // part strategy: forbidden one permission
// router.post("/forbiddenonepermission", secadmin.forbiddenOnePermission)
// // part strategy: permit one permission
// router.DELETE("/permitonepermission", secadmin.permitOnePermission)
// //three admin ip binding
// router.put("/updateadminip", secadmin.updateAdminIP)
// router.get("/adminiplist", secadmin.adminIPList)

router.get("/sysloglist", secadmin.getSyslogList)
router.get("/exportlog", secadmin.exportSysLog)

// get global setting
router.get("/getuserconfig", secadmin.getGlobalConfig)
router.put("/updateuserconfig", secadmin.updateGlobalConfig)
//
router.get("/getglobalconfig", secadmin.getGlobalConfig)

module.exports = router
