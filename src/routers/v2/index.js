const express = require('express');
const { taskRouter } = require('./task.router.js');

const v2Router = express.Router();

v2Router.use('/todos' , taskRouter);

// v2Router.use('/todos?' , taskRouter);

module.exports = {
    v2Router
};