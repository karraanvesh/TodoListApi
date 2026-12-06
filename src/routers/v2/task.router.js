const express = require('express');
const { createTaskHandler, getTasksHandler, updateTaskByIdHandler, deleteTaskByIdHandler, getTaskByIdHandler, getTasksByFilterHandler } = require('../../controllers/task.controller.js');

const taskRouter = express.Router();

taskRouter.post('/' , createTaskHandler);

taskRouter.patch('/:id' , updateTaskByIdHandler);

taskRouter.get('/:id' , getTaskByIdHandler);

// taskRouter.get('/' , getTasksHandler);

taskRouter.get('/' , getTasksByFilterHandler);

taskRouter.delete('/:id' , deleteTaskByIdHandler);

module.exports = {
    taskRouter
};