const { notEmpty } = require("../shared/validators/general-validators");
const { registerService, loginService, refreshService } = require("./auth.service");

async function registerController(req, res){
    const tokens = await registerService(req.body);

    res.status(201).json(tokens);
}

async function loginController(req, res) {
    const tokens = await loginService(req.body);

    res.json(tokens);
}

async function refreshContoller(req, res) {
    const newToken = await refreshService(req.body);

    res.json({
        accessToken: newToken
    });
}

module.exports = {
    registerController,
    loginController,
    refreshContoller
}