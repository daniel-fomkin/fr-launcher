const { minLengthValidation, notEmpty } = require("../shared/validators/general-validators");
const { getUserIdByUsername } = require("./auth.repository");

async function unqiueUsername(username) {
    if(await getUserIdByUsername(username)){
        const err = new Error("User with this username exists. Please choose another username");
        err.status = 409;

        throw err;
    }
}

async function usernameValidation(username, minLength) {
    notEmpty(username, "Username");
    minLengthValidation(username, minLength, "Username");
    await unqiueUsername(username);
}

function passwordValidation(password, minLength) {
    notEmpty(password, "Password");
    minLengthValidation(password, minLength, "Password");
}

module.exports = {
    usernameValidation,
    passwordValidation
}