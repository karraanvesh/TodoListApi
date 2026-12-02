import { Sequelize } from "sequelize";
import { dbConfig } from "./../../config/server.config.js";

const sequelize = new Sequelize(dbConfig.DB_NAME, 
    dbConfig.DB_USER,
    dbConfig.DB_PASS,
    {
        dialect: "mysql",
        host : dbConfig.DB_HOST,
        logging : true,
    }
);

export default sequelize;