const FIBOS = require('fibos.js');
const fibosClient = FIBOS();
const fs = require('fs');

const jsCode = fs.readTextFile('sfm.js')
let wasm = fibosClient.compileCode(jsCode)
fs.writeFileSync('sfm.wasm', wasm)

// const buf = fs.readFileSync('wasm');
// console.log(buf.toString())
