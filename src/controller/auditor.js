const {
    getSysLogListPage,
    exportLogExcel,
    getAllSysLog
} = require('../service/syslog')


const {
    updateUserPassword
} = require('../service/user')

const { getYamlConfig} = require('../util/config')

const moment = require('moment')

const fs = require('fs')

const { Sequelize } = require('sequelize')

// 更新用户密码
const updatePassword = async function (ctx) {

   
    const {
        useraccount, userpassword, new_password
    } = ctx.request.body

     
    const u = await updateUserPassword(useraccount, userpassword, new_password)

    if (u == true){
        ctx.body = {
            data: "更新用户成功",
            statusCode: 200,
        }
    }else{
        ctx.body = {
            message: u,
            statusCode: 403,
        }
    }   
}

const getSyslogList = async function (ctx) {
    const { index, size } = ctx.query

    const { start_date, end_date, useraccount, username, action_des, action } = ctx.query

    
    const { Op } = Sequelize

    let query = []

    if (useraccount !== null && useraccount !== "") {
        query.push({
            useraccount: { [Op.like]: `%${useraccount}%` }
        })
    }
    if (username !== null && username !== "") {
        query.push({
            username: { [Op.like]: `%${username}%` }
        })
    }
    if (action_des !== null && action_des !== "") {
        query.push({
            description: { [Op.like]: `%${action_des}%` }
        })
    }
    if (action !== null && action !== "") {
        query.push({
            act: { [Op.like]: `%${action}%` }
        })
    }
    query.push({
        [Op.or]:[{dat: null},{dat:''}]
    })

    
    const list = await getSysLogListPage(index, size, query, start_date, end_date)
    
    ctx.body = {
        data: {
            logs: list.rows,
            total: list.count,
        },
        statusCode: 200,
    }
}

//导出日志为excel表
const exportSysLog = async function (ctx) {

    //获取除三员外的所有用户信息，以json形式返回
    const syslog = await getAllSysLog()
    
    //获取当前时间
    let date = moment(Date.now()).format('YYYY年MM月DD日')

    let fileName = `日志${date}`

    //读取配置文件，获取output_path字段
    const config = getYamlConfig()
    let filePath = config.output_path

    //将用户数据导出为excel表，excel表在output_path路径下
    const fileSize = await exportLogExcel(syslog, date, filePath)

    //读取文件发送给前端
    let xlsx = fs.readFileSync(`${filePath}/日志${date}.xlsx`)

    ctx.body = xlsx

    //encodeURIComponent将文件名中的中文进行转码
    ctx.set({
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment; filename=' + encodeURIComponent(fileName) + ".xlsx",
        'Content-Length': fileSize
    });

}

module.exports = {
    updatePassword,
    getSyslogList,
    exportSysLog   
}