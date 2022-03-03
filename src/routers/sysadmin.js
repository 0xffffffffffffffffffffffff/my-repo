const Router = require('koa-router')

const router = new Router()
const sysadmin = require('../controller/sysadmin')
const { authToken } = require('../middleware/jwt')
// const {
//     addUserInfo,
//     updateUsersInfo,
//     DeleteUserInfo,
//     getAllDepartment,
// } = require('../controller/sysadmin')



// const { authToken } = require('../middleware/jwt')



//router.post('/adduser', addUserInfo)

//router.post('/updateuser', updateUsersInfo)

// router.delete('/deleteuser', DeleteUserInfo)

// router.GET("/importuser",  AddUserExcel)            // 查询部门信息，以列表的形式返回
// router.GET("/exportuser",  ExportUserExcel)         // 导出用户信息
// router.GET("/topdepartment",  GetTopDepartmentInfo) //添加部门时显示一级部门

// router.GET("/getdepartmentlist",  GetDepartmentList)       // 查询部门信息，以列表的形式返回 //添加用户时选择所在部门
// router.POST("/departmentlist",  GetDepartment)             // 查询部门信息，以嵌套结构体的形式返回(2级) //添加部门时选择二级部门
router.post("/alldepartmentlist",  authToken, sysadmin.getAllDepartment)       // 查询部门信息，以嵌套结构体的形式返回(3级) //查询部门时用到
//router.POST("/adddepartment",  AddDepartment)              // 添加部门
// router.PUT("/updatedepartmentinfo",  UpdateDepartmentInfo) // 修改部门信息
// router.DELETE("/deletedepartment",  DeleteDepartment)      //删除部门信息

// //add users
// router.POST("/adduser",  AddUserInfo)

// //see all users page
// router.GET("/getallusers/:index/:size",  GetAllUsersPage)

// //see users page by condition
// router.POST("/getallusers/:index/:size",  GetUsersByConditionPage)

// //update users
// router.PUT("/updateuser",  UpdateUsersInfo)

// //delete users
// router.DELETE("/deleteuser",  DeleteUserInfo)

// // batch import users by excel
// router.PUT("/importusers",  ImportUsersInfo)

// router.GET("/getuserconfig",  GetGlobalConfig)

// router.PUT("/updateuserconfig",  UpdateGlobalConfig)

module.exports = router
