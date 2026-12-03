const express = require('express');
const serverConfig = require("./config/server.config.js");
const sequelize = require("./db/models/sequelize.js");
const User = require("./db/models/user.js");
const Task = require("./db/models/task.js");

const app = express();

app.get('/todo' , (req , res) => {
    res.send("Welcome to TODO API Project");
});

app.listen(serverConfig.PORT , async () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);

    try {
        await sequelize.authenticate();
        console.log("Successfully connected to the database");

        const userId = 1;
        const user = await User.findByPk(userId);

        if(!user) {
            throw new Error("Not Found Error");
        }
        
        await user.destroy();

        console.log(`User with id:  ${userId} has been deleted successfully : `);

    } catch (error) {
        console.log(`Unable to connect to the database` , error); 
    }

});