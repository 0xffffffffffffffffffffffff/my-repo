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


            //let fatherid = depart[i].father_id //todo
            let departlevel = depart[i].depart_level
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //todo
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = ''
            let department = ''

            //console.log('fatherid:',depart[i].father_id)
            

            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)
            console.log(departid)
            return departid

        }
    }

}

async function addDepart2(depart){
    console.log('其它部门开始添加')
    //非一级部门信息上链 (除fatherid均上链)
    for (let i = 0; i < depart.length; i++) {
        if (depart[i].id != 1) {

            //id链上自增
            let id = 0 //todo

            //随便定义fatherid
            let fatherid = -2


            //let fatherid = depart[i].father_id //todo
            let departlevel = depart[i].depart_level
            let departname = depart[i].depart_name
            let departdesc = depart[i].depart_desc
            let departorder = depart[i].depart_order
            let orgid = depart[i].org_id //todo
            let cat = `${depart[i].created_at}`
            let uat = `${depart[i].updated_at}`
            let dat = `${depart[i].deleted_at}`
            let usersendfile = depart[i].user_send_file
            let userviewfile = depart[i].user_view_file
            let usersww = ''
            let department = ''

            //console.log('fatherid:',depart[i].father_id)
            
            await insertDeptData(id, fatherid, departlevel, departname, departdesc, departorder, orgid, cat, uat, dat, usersendfile, userviewfile, usersww, department)
            
            //用一维数组记录原来MySQL的部门id
            departid.push(depart[i].id)
            //console.log(departid)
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
            console.log('length', departid.length)
            for (let j = 0; j < departid.length; j++) {
                departmentid = `${departid[j]}`
                console.log('数组存储的原mysql的部门id:', departmentid)
                console.log('原mysql的父级部门id', depart[i].father_id)
                //若数组departid中的值等于原MySQL中的fatherid
                //j正好是现在链上自增的fatherid
                if (departmentid == depart[i].father_id) {
                    fatherid = j
                    console.log('fatherid:', fatherid)
                    break    
                } 

            }
            //从数组中查找对应的id
            for (let k = 0; k < departid.length; k++) {
                if (departid[k] == depart[i].id) {
                    id = k
                    console.log('id:', id)
                    break

                }

            }
            console.log('loop:', i)
            console.log('更新fatherid', fatherid)
            console.log('更新部门的id', id)
            await updateDeptData(id, fatherid, -1, "", "", -1, "", "", "", "", "", "", "", "")
        }
    }

}

//添加部门
async function addDepartment(s1){

    
    //读取mysql所有部门信息
    let depart = await runSQL(s1)
    //先单独添加一级部门
    let departid = await addDepart1(depart)
    console.log('1级部门添加完成')

    await addDepart2(depart)

    await updatefatherid(depart)

    return departid


}




module.exports = {
    addDepartment
}