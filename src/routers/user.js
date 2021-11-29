const Router = require('koa-router')
const router = new Router()

const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')
let userDbPath = path.resolve(__dirname, '../../db/user.db')
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: userDbPath
})
var _user = require('../models/user')
var User = _user(sequelize, DataTypes)


async function userAll() {
    return await User.findAll()
}

router.get('/all', async (ctx) => {
    let users = await userAll()
    ctx.body = users
})

module.exports = router