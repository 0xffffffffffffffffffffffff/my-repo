const Koa = require('koa')
const app = new Koa()
const log = console.log.bind(console)
const sqlite3 = require('sqlite3').verbose()
let db = new sqlite3.Database('user.db')

const Router = require('koa-router')
const router = new Router()

async function userAll() {
    return new Promise((resolve) => {
        db.all(`select * from user`, (err, row) => {
            if (err) {
                throw err
            } else {
                resolve(row)
            }
        })
    })
}

router.get('/index',  (ctx) => {
    ctx.body = "index"
})

router.get('/user', async (ctx) => {
    let users = await userAll()
    ctx.body = users
})

app.use(router.routes())
app.use(router.allowedMethods())

app.listen(3000)
log('server is started.')