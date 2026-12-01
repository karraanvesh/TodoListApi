import dotenv from 'dotenv';

// loads the environment variables from .env file into process.env
dotenv.config();

const serverConfig = {
    PORT : Number(process.env.PORT) || 8080
};

export default serverConfig;