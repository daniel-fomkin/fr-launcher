const express = require('express');
const authRouter = require('./modules/auth/auth.router');
const errorHandler = require('./modules/shared/middlewares/error-handler');

const app = express();

app.use(express.json());

app.get("/", (req, res) => res.send("HII"));
app.use("/auth", authRouter);

app.use(errorHandler);

module.exports = app;