
const stringToBuffer = async function (str) {
    
    var strs = new Array()
    strs = str.split(",")
    
    console.log(strs)
    
    var buffer = Buffer.from(strs)

    console.log(buffer)

    return buffer

}

module.exports = {
    stringToBuffer
    
}