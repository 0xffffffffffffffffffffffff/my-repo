const YAML = require('yamljs')
const fs = require('fs')

const loadConfig = function () {
    const config = YAML.load('config.yaml')
    global.config = config
}

const saveConfig = function () {
    const config = YAML.stringify(global.config) 
    fs.writeFileSync('config.yaml', config)
}

const getConfig = function () {
    if (!global.config) {
        loadConfig()
    }
    return global.config
}

const setConfig = function (newConfig) {
    global.config = Object.assign(global.config, newConfig)
    saveConfig()
}

module.exports = {
    loadConfig,
    saveConfig,
    getConfig,
    setConfig,
}