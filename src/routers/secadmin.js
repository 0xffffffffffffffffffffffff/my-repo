const Router = require('koa-router')
const router = new Router()
const secadmin = require('../controller/secadmin')
const { authToken } = require('../middleware/jwt')

// 修改用户密码

router.put("/updatepassword", authToken, secadmin.updatePassword)

router.put("/resetpassword", authToken, secadmin.resetUserPassword)
// // 更新用户信息
// router.put("/updateuser", secadmin.updateUsersInfo)
// //查询所有被锁定的用户
router.get("/getexceptionuser/:index/:size", secadmin.getAllExceptionUsers)
// //解除指定用户的锁定
router.put("/removeexceptionuser/:user_account", secadmin.removeExceptionUser)

//see users page by condition
router.post("/getallusers2/:index/:size",authToken, secadmin.getUsersByConditionPage)

// //部门管理员设置 设置部门名称，部门管理员，分配管理员 部门、快速查找、人员选择、已有管理员

router.get("/alldepartmentlist", authToken, secadmin.getAllDepartment) // 查询部门信息，以递归的形式返回（包括一级部门）

// //分配管理员
// router.put("/allocatedepartadmin", secadmin.allocateDepartAdmin)
// router.put("/deletedepartadmin", secadmin.deleteDepartAdmin) // 删除管理员

// router.get("/getleaderinfo/:department_id/:user_type", secadmin.getAdminInfByDepart) //查询指定部门的领导
// router.put("/allocatedepartleader", secadmin.allocateDepartAdmin)                    //分配部门领导
// router.put("/deletedepartleader", secadmin.deleteDepartAdmin)                        // 删除部门领导
// router.post("/adminpublishlevel", secadmin.adminPublishLevelSetting)                 // 管理员发布等级设置


// // get global setting
// router.get("/getglobalconfig", secadmin.getGlobalConfig)

// // global user file send setting
router.put("/filesendsetting", secadmin.globalFileSendSetting)

// // get department user file setting
// router.get("/getdepartfilesetting/:department_id", secadmin.getDepartmentFileSetting)
// //department user file setting
// router.put("/departfilesetting", secadmin.departmentFileSetting)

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
// router.get("/exportlog", secadmin.exportSysLog)

router.get("/getuserconfig", secadmin.getGlobalConfig)

router.put("/updateuserconfig", secadmin.updateGlobalConfig)

module.exports = router
