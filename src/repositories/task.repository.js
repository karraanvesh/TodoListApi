const { Task } = require("../db/models/task.js");

async function createTask(taskDetails) {
    try {

        console.log(taskDetails);

        const task = await Task.create({
            title : taskDetails.title,
            description : taskDetails.description,
            userId : taskDetails.userId
        });

        console.log(task);

        return task;

    } catch (error) {
        console.log(error);
    }
}

async function getTasks() {
    try {
        const tasks = await Task.findAll();

        return tasks;
    } catch (error) {
        console.log(error);
    }
}

async function getTaskById(id) {
    try {

        // console.log("user id from repo : " , userId);

        const task = await Task.findByPk(id);

        if(!task) {
            throw new Error("Not Found Error");
        }

        return task;
    } catch (error) {
        console.log(error);
    }
}

async function updateTaskById(id , description) {
    try {
        const task = await Task.findByPk(id);

        if(!task) {
            throw new Error("Not Found Error");
        }

        task.description = description;

        await task.save();

        return task;
    } catch (error) {
        console.log(error);
    }
}

async function deleteTaskById(id) {
    try {
        const task = await Task.findByPk(id);

        if(!task) {
            return false;
        }

        await task.destroy();

        return true;
    } catch (error) {
        console.log(error);
    }
}

async function getTasksByFilter(page , limit) {
    try {
        let rowIndex = ((page - 1) * limit);

        const tasks = await Task.findAll({offset : rowIndex  , limit : limit});

        return tasks;
     } catch (error) {
        console.log(error);
    }
}

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTaskById,
    deleteTaskById,
    getTasksByFilter
};