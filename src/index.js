import express from 'express'; // importing express
import serverConfig from './config/server.config.js';

/**
 * Here , we are calling the express function , which will create
 * a brand new express server object and returns it
 */
const app = express();

/**
 * If the get request is made to the /todo endpoint , 
 * then we are responding back with a string as a 
 * response.
 */
app.get('/todo' , (req , res) => {
    res.send("Welcome to TODO API Project");
});

/**
 * Configuring the PORT number to which the express server should start 
 * or to listen to . If the express server is able to start the server 
 * on the defined PORT , then the callback will be executed which will print 
 * a logger message , Server started at PORT : port number
 */
app.listen(serverConfig.PORT , () => {
    console.log(`Server started at PORT : ${serverConfig.PORT}`);
});