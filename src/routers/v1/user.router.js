const express = require('express');
const { signupHandler } = require('../../controllers/user.controller.js');

const userRouter = express.Router();

userRouter.post('/signup' , signupHandler);

module.exports = {
    userRouter
};