const { Model, where } = require('sequelize/dist')
const random = require('string-random')

const PublishRecord = require('../models/publishrecord')

const getPublishRecordAll = async function () {
    return await PublishRecord.findAll()
}

module.exports = {
    getPublishRecordAll,
}