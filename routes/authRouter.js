
//external module
const express = require('express')
const authRouter = express.Router();

//local module
// const rootDir = require("../utils/pathutil");
// const { registeredHomes } = require('./hostRouter');

const authController = require("../controllers/authController")

authRouter.get("/login" , authController.getLogin)
authRouter.post("/login",authController.postLogin)
authRouter.post("/logout", authController.postLogout);
authRouter.get("/signup", authController.getSignup)
authRouter.post("/signup",authController.postSignup)


module.exports = authRouter;