import dotenv from 'dotenv';

function loadEnv() {

    console.log(`Env variables loaded`);

    // loads the environment variables from .env file into the process.env
    dotenv.config();

    // console.log(process.env);
}

loadEnv();

const serverConfig = {
    PORT : Number(process.env.PORT) || 8080
};

export const dbConfig = {
    DB_NAME : process.env.DB_NAME || 'TODOS',
    DB_USER : process.env.DB_USER || 'root',
    DB_PASS : process.env.DB_PASS || 'Anvesh@123',
    DB_HOST : process.env.DB_HOST || 'localhost'
};



export default serverConfig;