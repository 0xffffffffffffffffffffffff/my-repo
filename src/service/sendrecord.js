const SendRecord = require('../models/sendrecord')

const getSendRecordAll = async function () {
    return await SendRecord.findAll()
}

module.exports = {
    getSendRecordAll,
}
