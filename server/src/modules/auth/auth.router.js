const express = require("express");
const { registerController, loginController, refreshContoller } = require("./auth.controller");

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/refresh", refreshContoller)
// router.get("/logout");

module.exports = router;