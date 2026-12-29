const jwt = require("jsonwebtoken");
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET;

function generateAccessToken(user_id){
    return jwt.sign({ user: user_id }, JWT_SECRET, { expiresIn: "1h" });
}

function generateRefreshToken(){
    return crypto.randomBytes(32).toString("hex");
}

function hashRefreshToken(token){
    return crypto.createHash("sha256").update(token).digest('hex');
}

function verifyAccessToken(token){
    try{
        jwt.verify(token, JWT_SECRET);
    }
    catch{
        const err = new Error("Bad access token");
        err.status = 401;

        throw err;
    }
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    hashRefreshToken,
    verifyAccessToken
}