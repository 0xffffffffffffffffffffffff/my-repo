const casbin = require('casbin')
const CasbinRpcAdapter = require('../util/adapter')
const path = require('path')
const modelPath = path.join(__dirname, '../../rbac_model.conf')


class Enforcer {
    constructor() {
        this.setAdapterPromise = null
    }
    static new() {
        if (!Enforcer.instance) {
            Enforcer.instance = new Enforcer()
        }
        return Enforcer.instance
    }
    async setAdapter() {
        if (!this.setAdapterPromise) {
            this.setAdapterPromise = casbin.newEnforcer(modelPath, new CasbinRpcAdapter())
        }
        return this.setAdapterPromise
    }
    async getEnforcer() {
        this.enforcer = await this.setAdapter()
        this.enforcer.loadPolicy()
        return this.enforcer
    }
}

module.exports = Enforcer.new()