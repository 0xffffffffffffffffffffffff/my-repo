const log4js = require('log4js')
const levels = {
    'trace': log4js.levels.TRACE,
    'debug': log4js.levels.DEBUG,
    'info': log4js.levels.INFO,
    'warn': log4js.levels.WARN,
    'error': log4js.levels.ERROR,
    'fatal': log4js.levels.FATAL
}

log4js.configure({
    appenders: {
        console: { type: 'console' },
        info: {
            type: 'file',
            filename: 'logs/all.log'
        },
        error: {
            type: 'dateFile',
            filename: 'logs/error',
            pattern: 'yyyy-MM-dd.log',
            alwaysIncludePattern: true      // 设置文件名称为 filename + pattern
        }
    },
    categories: {
        default: {
            appenders: ['console'],
            level: 'debug'
        },
        info: {
            appenders: ['info', 'console'],
            level: 'info'
        },
        error: {
            appenders: ['error', 'info', 'console'],
            level: 'error'
        }
    }
})


const debug = function () {
    let logger = log4js.getLogger('debug')
    logger.level = levels.debug
    let content = ''
    for (let i = 0; i < arguments.length; i++) {
        content += arguments[i] + ' '
    }
    logger.debug(content)
}

const info = function () {
    let logger = log4js.getLogger('info')
    logger.level = levels.info
    let content = ''
    for (let i = 0; i < arguments.length; i++) {
        content += arguments[i] + ' '
    }
    logger.info(content)
}

const error = function () {
    let logger = log4js.getLogger('error')
    logger.level = levels.error
    let content = ''
    for (let i = 0; i < arguments.length; i++) {
        content += arguments[i] + ' '
    }
    logger.error(content)
}

module.exports = {
    debug,
    info,
    error,
}