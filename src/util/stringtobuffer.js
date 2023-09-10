
const stringToBuffer = async function (str) {
    
    var strs = new Array()
    strs = str.split(",")
    
    console.log(strs)
    
    var buffer = Buffer.from(strs)
    console.log(buffer)
    return buffer
    // let encoder = new TextEncoder();
    // let uint8Array = encoder.encode(strs)
    // return uint8Array

}



module.exports = {
    stringToBuffer
    
}