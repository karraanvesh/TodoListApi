const express = require('express');
const { serverConfig } = require("./config/server.config.js");
const { v1Router } = require('./routers/v1/index.js');
const { v2Router }= require('./routers/v2/index.js');

const app = express();

app.use(express.json());

app.use('/api/v1' , v1Router);
app.use('/api/v2' , v2Router);

/**
 * TODO : 
 * 
 * Resolve the errors for get , update and delete api requests 
 */

app.listen(serverConfig.PORT , () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);

    // try {
    //     await sequelize.authenticate();
    //     console.log("Successfully connected to the database");

    //     const userId = 1;
    //     const user = await User.findByPk(userId);

    //     if(!user) {
    //         throw new Error("Not Found Error");
    //     }
        
    //     await user.destroy();

    //     console.log(`User with id:  ${userId} has been deleted successfully : `);

    // } catch (error) {
    //     console.log(`Unable to connect to the database` , error); 
    // }

});