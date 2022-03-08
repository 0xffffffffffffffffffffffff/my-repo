const Router = require('koa-router')

const router = new Router()
const secadmin = require('../controller/secadmin')
const {
    updatePassword,
    selectByCondition,
} = require('../controller/secadmin')
const { authToken } = require('../middleware/jwt')

router.post('/updatepassword', updatePassword)

// //修改密码
// secadmin.PUT("/updatepassword", authToken, secadmin.UpdatePassword)

// secadmin.PUT("/resetpassword", handlers.ResetUserPassword)
// // 更新用户信息
// secadmin.PUT("/updateuser", handlers.UpdateUsersInfo)
// //查询所有被锁定的用户
// secadmin.GET("/getexceptionuser/:index/:size", handlers.GetAllExceptionUsers)
// //解除指定用户的锁定
// secadmin.PUT("/removeexceptionuser/:user_account", handlers.RemoveExceptionUser)

//see users page by condition
router.post("/getallusers2/:index/:size",authToken, secadmin.getUsersByConditionPage)

// //部门管理员设置 设置部门名称，部门管理员，分配管理员 部门、快速查找、人员选择、已有管理员



router.get("/alldepartmentlist", authToken, secadmin.getAllDepartment) // 查询部门信息，以递归的形式返回（包括一级部门）




// //分配管理员
// secadmin.PUT("/allocatedepartadmin", handlers.AllocateDepartAdmin)
// secadmin.PUT("/deletedepartadmin", handlers.DeleteDepartAdmin) // 删除管理员

// secadmin.GET("/getleaderinfo/:department_id/:user_type", handlers.GetAdminInfByDepart) //查询指定部门的领导
// secadmin.PUT("/allocatedepartleader", handlers.AllocateDepartAdmin)                    //分配部门领导
// secadmin.PUT("/deletedepartleader", handlers.DeleteDepartAdmin)                        // 删除部门领导
// secadmin.POST("/adminpublishlevel", handlers.AdminPublishLevelSetting)                 // 管理员发布等级设置


// // get global setting
// secadmin.GET("/getglobalconfig", handlers.GetGlobalConfig)

// // global user file send setting
// secadmin.PUT("/filesendsetting", handlers.GlobalFileSendSetting)

// // get department user file setting
// secadmin.GET("/getdepartfilesetting/:department_id", handlers.GetDepartmentFileSetting)
// //department user file setting
// secadmin.PUT("/departfilesetting", handlers.DepartmentFileSetting)

// // part strategy: get all user permission info
// secadmin.POST("/getuserpermission/:index/:size", handlers.GetPartPermissionPage)
// // part strategy: forbidden one permission
// secadmin.POST("/forbiddenonepermission", handlers.ForbiddenOnePermission)
// // part strategy: permit one permission
// secadmin.DELETE("/permitonepermission", handlers.PermitOnePermission)
// //three admin ip binding
// secadmin.PUT("/updateadminip", handlers.UpdateAdminIP)
// secadmin.GET("/adminiplist", handlers.AdminIPList)

// secadmin.GET("/sysloglist", handlers.GetSyslogList)
// secadmin.GET("/exportlog", handlers.ExportSysLog)

module.exports = router
