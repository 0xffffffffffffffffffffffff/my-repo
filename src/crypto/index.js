var crypto = require("crypto");   //官方库
var eccrypto = require("eccrypto"); //椭圆曲线加密库

async function keypairsGenerate() {
    //一个新的随机的32字节私钥。
    var privateKey = eccrypto.generatePrivate();

    console.log("私钥：",privateKey)
    //私钥对应的未压缩（65字节）公钥。
    var publicKey = eccrypto.getPublic(privateKey);
    console.log("公钥：",publicKey)
    //字符串
    var str = "message to sign";
    //使用sha256哈希字符串
    var msg = crypto.createHash("sha256").update(str).digest();
    //使用私钥签名哈希数据
    eccrypto.sign(privateKey, msg).then(function (sig) {
        console.log("Signature in DER format:", sig);
        //使用公钥验证签名数据和哈希数据是否匹配
        eccrypto.verify(publicKey, msg, sig).then(function () {
            console.log("Signature is OK");
        }).catch(function () {
            console.log("Signature is BAD");
        });
    });
}

async function messageCrypto() {
    //适用于对数据进行非对称加密
    var eccrypto = require("eccrypto");
    //生成两对公私钥
    var privateKeyA = eccrypto.generatePrivate();
    var publicKeyA = eccrypto.getPublic(privateKeyA);
    var privateKeyB = eccrypto.generatePrivate();
    var publicKeyB = eccrypto.getPublic(privateKeyB);

    //使用B的公钥加密字符串字节
    var a= await eccrypto.encrypt(publicKeyA,Buffer.from("123131231231"));
    console.log(a)
    var b = await eccrypto.decrypt(privateKeyA,a);
    console.log(b.toString())
    // eccrypto.encrypt(publicKeyB, Buffer.from("msg to b")).then(function (encrypted) {
    //     //使用B的私钥解密字符串字节
    //     eccrypto.decrypt(privateKeyB, encrypted).then(function (plaintext) {
    //         console.log("Message to part B:", plaintext.toString());
    //     });
    // });

    //使用A的公钥加密字符串字节
    // eccrypto.encrypt(publicKeyA, Buffer.from("msg to a")).then(function (encrypted) {
    //     //使用A的私钥解密字符串字节
    //     eccrypto.decrypt(privateKeyA, encrypted).then(function (plaintext) {
    //         console.log("Message to part A:", plaintext.toString());
    //     });
    // });
}
module.exports = {
    keypairsGenerate,
    messageCrypto
}