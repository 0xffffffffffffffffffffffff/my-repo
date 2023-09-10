const {
    insertConfigData,
} = require('./rpc')

const {
    runSQL
} = require('./readmysql')


async function addGlobalConfig(s7){
    let config = await runSQL(s7)

    for (let i=0; i < config.length; i++){

        let id = -1 //todo
        let pwdlen = config[i].pwd_len
        let pwdnum = config[i].login_num
        let pwdvp = config[i].pwd_validity_period
        let validityst = config[i].validity_start_time
        let usersf = config[i].user_send_file
        let defaultcu = config[i].default_choose_user
        let userrf = config[i].user_receive_file
        let filemvp = config[i].file_max_validity_period
        let usermc = config[i].user_max_confidentiality
        let filemc = config[i].file_max_validity_period
        let sendal = config[i].send_approval_level
        let publishal = config[i].publish_approval_level
        

        await insertConfigData(id, pwdlen, pwdnum, pwdvp, validityst, usersf, defaultcu, userrf, filemvp, usermc, filemc, sendal, publishal)

    }

}

module.exports = {
    addGlobalConfig
}