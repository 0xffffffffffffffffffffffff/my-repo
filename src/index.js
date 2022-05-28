/* eslint-disable no-console */
const Koa = require('koa')
const cors = require('@koa/cors')
const app = new Koa()
const bodyParser = require('koa-body')
const { keypairsGenerate, messageCrypto } = require('./crypto')
const catchError = require('./middleware/catchError')
const router = require('./routers/index')
const rpc = require('./rpc/rpc')
const { loadYamlConfig } = require('./util/config')
const { info } = require('./util/log4js')

loadYamlConfig()

app.use(cors())
app.use(bodyParser({
    enableTypes: ['json', 'form', 'text'],
    multipart: true, // ***** 就是这个 (是否支持 multipart-formdate 的表单)
    formidable: {
        maxFileSize: 10 * 1024 * 1024 * 1024, // 设置上传文件大小最大限制，默认2M,当前设置10GB
        keepExtensions: true, // 保留文件拓展名
    },
}))
app.use(catchError)
app.use(router.routes())
app.use(router.allowedMethods())
const PORT = 8000
app.listen(PORT)
rpc.main() // 重启sfm-server无需注释

info('server is started at ' + PORT)
