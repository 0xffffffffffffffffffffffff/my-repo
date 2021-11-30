const jwt = require('jsonwebtoken')
const signkey = 'backend_sfm_CJ1c2VyX2lkIjoiNGQ0Mzc5'

const setToken = (username) => {
    return jwt.sign({
        username
    }, signkey, { expiresIn: '7d' })
}

const verToken = (token) => {
    return jwt.verify(token, signkey)
}

// const setToken = (username) => {
//     return new Promise((resolve) => {
//         const token = jwt.sign({
//             username
//         }, signkey, { expiresIn: '7d' })
//         resolve(token)
//     })
// }

// const verToken = (token) => {
//     return new Promise((resolve, reject) => {
//         jwt.verify(token, signkey, (err, result) => {
//             if (err) {
//                 console.error(err)
//                 reject(err)
//             } else {
//                 resolve(result)
//             }
//         })
//     })
// }

module.exports = {
    setToken,
    verToken,
}