const { notEmpty } = require("../shared/validators/general-validators");
const { createNewUser, getPasswordHashByUsername, createSession, getUserIdByUsername, getTokenDataByHash, deleteSession } = require("./auth.repository");
const { usernameValidation, passwordValidation } = require("./auth.validators");
const { hashData, checkData } = require("./utils/hash");
const { generateAccessToken, generateRefreshToken, hashRefreshToken } = require("./utils/jwt");

async function registerService(data){
    notEmpty(data, 'Username and password');

    const { username, password } = data;

    await usernameValidation(username, 4);
    console.log("test");

    passwordValidation(password, 6);


    const hashedPassowrd = await hashData(password);

    createNewUser(username, hashedPassowrd);

    return (await loginService(data));
}

async function loginService(data) {
    notEmpty(data, 'Username and password');

    const { username, password } = data;

    if(!username || !password){
        const err = new Error('Invalid credentials');
        err.status = 400;

        throw err;
    }

    const hashedPassowrd = await getPasswordHashByUsername(username); 

    if(!hashedPassowrd){
        const err = new Error("Invalid credentials");
        err.status = 400;

        throw err;
    }

    if(!(await checkData(password, hashedPassowrd))){
        const err = new Error('Invalid credentials');
        err.status = 400;

        throw err;
    }



    const userId = await getUserIdByUsername(username);

    const accessToken = generateAccessToken(userId);
    const refreshToken = generateRefreshToken();
    const refreshTokenHash = hashRefreshToken(refreshToken);

    await createSession(userId, refreshTokenHash);

    return { accessToken, refreshToken };
}

async function refreshService(data) {
    notEmpty(data, "Refresh token");

    const { refreshToken } = data;

    notEmpty(refreshToken, "Refresh token");
    const hashedToken = hashRefreshToken(refreshToken);



    const tokenData = await getTokenDataByHash(hashedToken);
    if(!tokenData){
        const err = new Error("This token not exists");
        err.status = 401;

        throw err;
    }
    
    const expiresAt = tokenData.expires_at;
    const userId = tokenData.user_id;

    if(!expiresAt){
        deleteSession(hashedToken);
        const err = new Error("This token is expired");
        err.status = 401;

        throw err;
    }

    return generateAccessToken(userId);
}

module.exports = {
    registerService,
    loginService,
    refreshService
}