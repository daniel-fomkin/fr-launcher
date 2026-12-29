const argon2 = require('argon2');

async function hashData(data){
    console.log(data)
    return (await argon2.hash(data));
}

async function checkData(data, hashData) {
    return (await argon2.verify(hashData, data));
}

module.exports = {
    hashData, 
    checkData
}