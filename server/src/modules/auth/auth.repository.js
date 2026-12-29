const database = require("../shared/database/db");
const { notEmpty } = require("../shared/validators/general-validators");

async function getUserIdByUsername(username){
    const response = (await database.query("SELECT id FROM users WHERE username=$1", [username])).rows[0];
    if(response){
        return response.id
    }

    return response
}

async function getPasswordHashByUsername(username) {
    const response = (await database.query("SELECT password_hash FROM users WHERE username=$1", [username])).rows[0];
    
    if(response){
        return response.password_hash
    }
    
    return response
}

async function getTokenDataByHash(tokenHash) {
    return (await database.query("SELECT user_id, expires_at FROM sessions WHERE token_hash=$1", [tokenHash])).rows[0];
}

async function createNewUser(username, hashedPassword) {
    await database.query("INSERT INTO users(username, password_hash) VALUES($1, $2)", [username, hashedPassword]);
}

async function createSession(userId, refreshTokenHash) {
    await database.query("INSERT INTO sessions(user_id, token_hash) VALUES($1, $2)", [userId, refreshTokenHash]);
}

async function deleteSession(refreshTokenHash) {
    await database.query("DELETE FROM sessions WHERE token_hash = $1", [refreshTokenHash]);
}

module.exports = {
    getUserIdByUsername,
    getPasswordHashByUsername,
    getTokenDataByHash,
    createNewUser,
    createSession,
    deleteSession
}