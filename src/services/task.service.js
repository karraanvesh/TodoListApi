const { createTask, getTasks, getTaskById, updateTaskById, deleteTaskById, getTasksByFilter } = require("../repositories/task.repository.js");
const jwt = require('jsonwebtoken');
const { authConfig } = require("../config/server.config.js");
const { getUserByEmail } = require("../repositories/user.repository.js");

async function verifyToken(token , userId) {
    try {
        // Step 1 : Here , jwt.verify() takes token and secretKey , applies
        // the decryption algo to get back the details of payload which 
        // contains user details ( email , id )

        const userDetails = await jwt.verify(token , authConfig.secretKey);

         console.log("user details are : " , userDetails);

        if(!userDetails) {
            throw new Error("Unauthorized error , Invalid JWT Token");
        }

        console.log("user details are : " , userDetails);

        // Step 2 : Check whether the user email id exists in database or not .
        // If yes , user is valid or else invalid user.

        const user = await getUserByEmail(userDetails.email);

        console.log("user details from db : ", user);

        if(!user) {
            throw new Error("Unauthorized error , Invalid JWT Token");
        }

        // Step 3 : For update and delete task , we need to ensure the user is the creator
        // of the task , if yes we are allowing the user to update and delete the task or else
        // user is not authorized to perform this operation.

        console.log(userId)

        if(userId && user.id != userId) {
            throw new Error("Unauthorized error");
        }

        return user;
    } catch (error) {
        console.log(error);
    }
}

async function createTaskService(taskDetails , token) {
    try {

        const isValidToken = await verifyToken(token , null);

        if(!isValidToken) {
            throw new Error("Unauthorized error");
        }

        taskDetails.userId = isValidToken.id;

        const task = await createTask(taskDetails);

        return task;

    } catch (error) {
        console.log(error);
    }
}

async function getTasksService(token) {
    try {

        const response = await verifyToken(token , null);

        if(!response) {
            throw new Error("Unauthorized error");
        }

        const tasks = await getTasks();

        return tasks;
        
    } catch (error) {
        console.log(error);
    }
}

async function getTaskByIdService(token , id) {
    try {
        const response = await verifyToken(token , null);

        if(!response) {
            throw new Error("Unauthorized error");
        }

        const task = await getTaskById(id);

        return task;
    } catch (error) {
        console.log(error);
    }
}

async function updateTaskByIdService(token , id , description) {
    try {

        const task = await getTaskById(id);
        const userId = task.userId;

        const response = await verifyToken(token , userId);

        if(!response) {
            throw new Error("Unauthorized error");
        }

        const updatedTask = await updateTaskById(id , description);

        return updatedTask;
    } catch (error) {
        console.log(error);
    }
}

async function deleteTaskByIdService(token , id) {
    try {
        const task = await getTaskById(id);
        const userId = task.userId;

        const response = await verifyToken(token , userId);

        if(!response) {
            throw new Error("Unauthorized error");
        }

        const result = await deleteTaskById(id);

        return result;
    } catch (error) {
        console.log(error);
    }
}

async function getTasksByFilterService(token , page , limit){
    try {

        const isAuthenticated = await verifyToken(token , null);

        if(!isAuthenticated) {
            throw new Error("Unauthorized error");
        }

        const tasks = await getTasksByFilter(page , limit);

        return tasks;
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    createTaskService,
    getTasksService,
    getTaskByIdService,
    updateTaskByIdService,
    deleteTaskByIdService,
    getTasksByFilterService
}