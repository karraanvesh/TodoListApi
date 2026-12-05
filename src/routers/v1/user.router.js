const express = require('express');
const { signupHandler, signinHandler } = require('../../controllers/user.controller.js');

const userRouter = express.Router();

userRouter.post('/signup' , signupHandler);

userRouter.post('/signin' , signinHandler);

module.exports = {
    userRouter
};