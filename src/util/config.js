const YAML = require('yamljs')
const fs = require('fs')

const loadYamlConfig = function () {
    const config = YAML.load('config.yaml')
    global.config = config
}

const saveYamlConfig = function () {
    const config = YAML.stringify(global.config) 
    fs.writeFileSync('config.yaml', config)
}

const getYamlConfig = function () {
    if (!global.config) {
        loadYamlConfig()
    }
    return global.config
}

const setYamlConfig = function (newConfig) {
    global.config = Object.assign(global.config, newConfig)
    saveYamlConfig()
}

module.exports = {
    loadYamlConfig,
    saveYamlConfig,
    getYamlConfig,
    setYamlConfig,
}