const {
    insertCasbData,
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')


async function addCabinRule(s8){
    let casbin = await runSQL(s8)
    let cnt = 0

    for (let i=0; i < casbin.length; i++){

        let ptype = casbin[i].p_type
        let v0 = casbin[i].v0


        let path = casbin[i].v1
        let v1, v2
        if (path == '/sfm/file/upload'){
            v1 = '/sfm/user/filesend'
            v2 = 'POST'

        }else if(path == '/sfm/file/upload2'){
            v1 = '/sfm/user/filepublish'
            v2 = 'POST'

        }else if(path == '/sfm/file/download'){
            v1 = '/sfm/user/downloadfile'
            v2 = 'GET'

        }else{
            v1 = '/sfm/user/recepubfilelist'
            v2 = 'POST'
        }
        let v3 = 'deny'
        let v4 = casbin[i].v4
        let v5 = cnt++
        if(cnt == 10000){
            cnt = 0 
        }

        await insertCasbData(ptype, v0, v1, v2, v3, v4, v5)
        

    }

}

module.exports = {
    addCabinRule
}