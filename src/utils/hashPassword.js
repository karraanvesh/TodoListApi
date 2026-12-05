const bcrypt = require('bcrypt');
const { authConfig }= require('../config/server.config.js');

async function hashPassword(plainPassword) {

    try {
        const saltRounds = authConfig.saltRounds;
        const encryptedPassword = await bcrypt.hash(plainPassword , saltRounds);

        return encryptedPassword;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    hashPassword
}