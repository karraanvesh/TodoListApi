const { createTaskService,
    getTasksService,
    getTaskByIdService,
    updateTaskByIdService,
    deleteTaskByIdService,  
    getTasksByFilterService} = require("../services/task.service.js");

async function createTaskHandler(req , res) {

    const taskDetails = {
        title : req.body.title,
        description : req.body.description
    }

    const task = await createTaskService(taskDetails , req.headers.token);

    if(!task) {
        res.status(401).json({
            message : "Unauthorized",
            data : null,
            success : false
        });
    } else {
        res.status(201).json({
            message : "Task created successfully",
            data : task,
            success : true
        });
    }
}

async function getTasksHandler(req , res) {
    const tasks = await getTasksService();

    if(!tasks) {
        res.status(401).json({
            message : "Unauthorized",
            data : null,
            success : false
        });
    } else {
        res.status(200).json({
            message : "Tasks fetched successfully",
            data : tasks,
            success : true
        });
    }
}

async function getTaskByIdHandler(req , res) {

    const token = req.headers.token;
    const task = await getTaskByIdService(token , Number(req.params.id));

    if(!task) {
        res.status(401).json({
            message : "Unauthorized",
            data : null,
            success : false
        });
    } else {
        res.status(200).json({
            message : "Tasks fetched successfully",
            data : task,
            success : true
        });
    }
}

async function updateTaskByIdHandler(req , res) {

    const token = req.headers.token;
    const description = req.body.description;

    const task = await updateTaskByIdService(token , Number(req.params.id) , description);

    if(!task) {
        res.status(401).json({
            message : "Unauthorized",
            data : null,
            success : false
        });
    } else {
        res.status(200).json({
            message : "Task updated successfully",
            data : task,
            success : true
        });
    }
}

async function deleteTaskByIdHandler(req , res) {

    const token = req.headers.token;
    const task = await deleteTaskByIdService(token , Number(req.params.id));

    if(!task) {
        res.status(401).json({
            message : "Unauthorized",
            data : null,
            success : false
        });
    } else {
        res.status(204).json({
            message : "Task deleted successfully",
            data : null,
            success : true
        });
    }
}

async function getTasksByFilterHandler(req , res) {
    const token = req.headers.token;
    const page = Number(req.query.page);
    const limit = Number(req.query.limit);

    console.log("query params : " , req.query);

    const tasks = await getTasksByFilterService(token , page , limit);

    if(!tasks) {
        res.status(401).json({
            message : "Unauthorized error",
            data : null,
            success : false
        });
    } else {

        if(tasks.length == 0) {
            res.status(200).json({
                message : `No tasks to display`,
                data : tasks,
                success : true
            })
        }

        res.status(200).json({
            message : `Tasks fetched successfully`,
            data : tasks,
            success : true
        });
    }
}

module.exports = {
    createTaskHandler,
    getTasksHandler,
    getTaskByIdHandler,
    updateTaskByIdHandler,
    deleteTaskByIdHandler,
    getTasksByFilterHandler
}