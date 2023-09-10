const {
    insertDeptData,
    updateDeptData
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')

//定义数组存储原部门id
let departid = []


async function addDepart1(depart){
    
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id == 1) {



            //id链上自增
            let id = 0 //todo

            //1级部门fatherid为-1
            let fatherid = -1

            //let departlevel = depart[i].depart_level
            //departlevel与原golang项目无关
            //1级部门departlevel为1, 2级部门departlevel为2,以此类推
            let departlevel = 1
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //org_id字段，是无用字段
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            if (dat == 'NULL'||dat == 'null'){
                dat = ''
            }
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = '' //无用字段
            let department = ''  //无用字段


            

            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)


        }
    }

}


async function addDepart2(depart){
    //非一级部门信息上链 (除fatherid均上链)
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id != 1) {

            //id链上自增
            let id = 0 //todo

            //先随便定义fatherid,生成数据后再更新fatherid
            let fatherid = -2
            //let departlevel = depart[i].depart_level
            //项目中最多存在3级部门,判断mysql中的fatherid是否为1级部门
            //如果是，则departlevel为2，否则为3
            let oldfatherid = depart[i].father_id
            let departlevel
            if (oldfatherid == '1'){
                departlevel = 2
            }else{
                departlevel = 3
            }
           
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //todo
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            if (dat == 'NULL'||dat == 'null'){
                dat = ''
            }
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = ''
            let department = ''


            
            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)

        }
    }
}

async function updatefatherid(depart){
    //更新fatherid字段
    let fatherid
    let id
    let departmentid
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id != 1) {
            for (let j = 0; j < departid.length; j++) {
                departmentid = `${departid[j]}`
                //若数组departid中的值等于原MySQL中的fatherid
                //j正好是现在链上自增的fatherid
                if (departmentid == depart[i].father_id) {
                    fatherid = j
                    break    
                } 

            }
            //从数组中查找对应的id
            for (let k = 0; k < departid.length; k++) {
                if (departid[k] == depart[i].id) {
                    id = k
                    break

                }

            }

            await updateDeptData(id, fatherid, -1, "", "", -1, "", "", "", "", "", "", "", "")
        }
    }

}

//添加部门
async function addDepartment(s1){

    
    //读取mysql所有部门信息
    let depart = await runSQL(s1)
    //先单独添加一级部门
    await addDepart1(depart)

    await addDepart2(depart)

    await updatefatherid(depart)

    return departid


}




module.exports = {
    addDepartment
}