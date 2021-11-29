const Router = require('koa-router')
const router = new Router()
const path = require('path')
const sqlite3 = require('sqlite3').verbose()
let userDbPath = path.resolve(__dirname, '../../db/user.db')
let db = new sqlite3.Database(userDbPath)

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

router.get('/all', async (ctx) => {
    let users = await userAll()
    ctx.body = users
})

module.exports = router