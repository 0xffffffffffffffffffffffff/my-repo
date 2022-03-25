const Casbin = require('../models/casbin')

const getPolicyAll = async function () {
    const result = await Casbin.findAll()
    return result
}

const getPolicyId = async function (p_type, v0, v1, v2, v3, v4) {
    console.log('get policy id', p_type, v0)
    const result = await Casbin.findOne({ where: { p_type, v0, v1, v2, v3, v4 } })
    console.log('result', result)
    if (result != null) {
        return result.getDataValue('v5')
    }
    return null
}

module.exports = {
    getPolicyAll,
    getPolicyId,
}