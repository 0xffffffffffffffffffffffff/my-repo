/* eslint-disable no-console */
const Koa = require('koa')

const app = new Koa()
const bodyParser = require('koa-bodyparser')

const log = console.log.bind(console)
const router = require('./routers/index')
const rpc = require('./rpc/rpc')

app.use(bodyParser())
app.use(router.routes())
app.use(router.allowedMethods())

app.listen(8000)
rpc.main()
log('server is started.')
