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






router.put("/updatepassword", authToken, sysadmin.updatePassword)         //更新用户密码

//router.get("/importuser",  authToken, sysadmin.addUserExcel)            // 查询部门信息，以列表的形式返回
router.get("/exportuser",  authToken, sysadmin.exportUserExcel)         // 导出用户信息
router.get("/topdepartment",  authToken, sysadmin.getTopDepartmentInfo) //添加部门时显示一级部门

router.get("/getdepartmentlist",  authToken, sysadmin.getDepartmentList)       // 查询部门信息，以列表的形式返回 //添加用户时选择所在部门
router.post("/departmentlist",  authToken, sysadmin.getDepartment)             // 查询部门信息，以嵌套结构体的形式返回(2级) //添加部门时选择二级部门
router.post("/alldepartmentlist",  authToken, sysadmin.getAllDepartment)       // 查询部门信息，以嵌套结构体的形式返回(3级) //查询部门时用到
router.post("/adddepartment",  authToken, sysadmin.addDepartment)              // 添加部门
router.put("/updatedepartmentinfo",  authToken, sysadmin.updateDepartmentInfo) // 修改部门信息
router.put("/deletedepartment",  authToken, sysadmin.deleteDepartment)      //删除部门信息

//add users
router.post("/adduser",  authToken, sysadmin.addUserInfo)

// //see users page by condition
router.post("/getallusers/:index/:size", authToken, sysadmin.getUsersByConditionPage)

//update users
router.put("/updateuser", authToken, sysadmin.updateUsersInfo)

// //delete users
router.put("/deleteuser", authToken, sysadmin.deleteUserInfo)




module.exports = router
