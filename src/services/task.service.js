const { createTask, getTasks, getTaskById, updateTaskById, deleteTaskById, getTasksByFilter } = require("../repositories/task.repository.js");
const jwt = require('jsonwebtoken');
const { authConfig } = require("../config/server.config.js");
const { getUserByEmail } = require("../repositories/user.repository.js");

async function verifyToken(token) {
    try {
        /**
         * Step 1 : Here , jwt.verify() takes token and secretKey , applies
         * the decryption algo to get back the details of payload which 
         * contains user details ( email , id )
         */

        const userDetails = await jwt.verify(token , authConfig.secretKey);

        console.log("JWT Payload details : " , userDetails);

        /**
         * If the provided JWT Token is not a valid token i.e., tampered or malformed then 
         * we are going to throw an Unauthorized error
         */

        if(!userDetails) {
            throw new Error("Authentication error , Invalid JWT Token");
        }

        /**
         * Step 2 : Check whether the user email id exists in database or not .
         * If yes , user is valid or else invalid user.
         */

        const user = await getUserByEmail(userDetails.email);

        console.log("user details from db : ", user);

        /**
         * If the email id doesn't exist in the users table , then the 
         * user is not a valid user of the our platform . Hence , 
         * throwing the error
         */

        if(!user) {
            throw new Error("Authentication error , Invalid JWT Token");
        }

        /**
         * Return the user object , if the user.id == userId i.e., user is the creator of the task
         * hence they can delete or update the task.
         */

        return user;
    } catch (error) {
        console.log(error);
    }
}

async function isAuthorized(id , userId) {

    try {

        /**
         * Note : For update and delete task , we need to ensure the user is the creator
         * of the task , if yes we are allowing the user to update and delete the task or else
         * user is not authorized to perform this operation.
         */

        /**
         * id -> user id from the users table
         * userId -> userId field from the task table
         * 
         * If user.id matches with userId then the user is the creator of the task or else 
         * user is not the creator of the task.
         */
        
        if(id != userId) {
            throw new Error("Unauthorized error");
        }

        return true;
    } catch (error) {
        console.log(error);
    }
}

async function createTaskService(taskDetails , token) {
    try {

        const isAuthenticated = await verifyToken(token);

        if(!isAuthenticated) {
            throw new Error("Authentication error");
        }

        taskDetails.userId = isAuthenticated.id;

        const task = await createTask(taskDetails);

        return task;

    } catch (error) {
        console.log(error);
    }
}

async function getTasksService(token) {
    try {

        const isAuthenticated = await verifyToken(token);

        if(!isAuthenticated) {
            throw new Error("Authentication error");
        }

        const tasks = await getTasks();

        return tasks;
        
    } catch (error) {
        console.log(error);
    }
}

async function getTaskByIdService(token , id) {
    try {
        const isAuthenticated = await verifyToken(token);

        if(!isAuthenticated) {
            throw new Error("Authentication error");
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

        const user = await verifyToken(token);

        if(!user) {
            throw new Error("Authentication error");
        }

        const isTaskCreator = await isAuthorized(user.id , userId);

        if(!isTaskCreator) {
            throw new Error("Unauthorized error , User is not the creator of the task");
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

        const user = await verifyToken(token);

        if(!user) {
            throw new Error("Authentication error");
        }

        const isTaskCreator = await isAuthorized(user.id , userId);

        if(!isTaskCreator) {
            throw new Error("Unauthorized error , user is not the creator of the task");
        }

        const result = await deleteTaskById(id);

        return result;
    } catch (error) {
        console.log(error);
    }
}

async function getTasksByFilterService(token , page , limit){
    try {

        const user = await verifyToken(token , null);

        if(!user) {
            throw new Error("Authentication error");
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