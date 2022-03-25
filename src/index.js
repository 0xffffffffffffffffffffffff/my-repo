/* eslint-disable no-console */
const Koa = require('koa')

const app = new Koa()
// const bodyParser = require('koa-bodyparser')
const bodyParser = require('koa-body')

const log = console.log.bind(console)
const router = require('./routers/index')
const rpc = require('./rpc/rpc')
const { loadYamlConfig } = require('./util/config')
const log4js = require("log4js");
loadYamlConfig()
app.use(bodyParser({
    enableTypes: ['json', 'form', 'text'],
    multipart: true, // ***** 就是这个 (是否支持 multipart-formdate 的表单)
    formidable: {
        maxFileSize: 10 * 1024 * 1024 * 1024, // 设置上传文件大小最大限制，默认2M,当前设置10GB
        keepExtensions: true, // 保留文件拓展名
    },
}))

app.use(router.routes())
app.use(router.allowedMethods())
app.listen(8000)
//rpc.main()

log4js.configure({
  appenders: { syslog: { type: "file", filename: "syslog.log" } },
  categories: { default: { appenders: ["syslog"], level: "error" } }
});

log('server is started.')
