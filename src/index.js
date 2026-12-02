import express from 'express';
import serverConfig from './config/server.config.js';
import sequelize from './db/models/sequelize.js';

const app = express();

app.get('/todo' , (req , res) => {
    res.send("Welcome to TODO API Project");
});

app.listen(serverConfig.PORT , async () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);

    try {
        await sequelize.authenticate();
        console.log("Successfully connected to the database");
    } catch (error) {
        console.log(`Unable to connect to the database` , error); 
    }

});