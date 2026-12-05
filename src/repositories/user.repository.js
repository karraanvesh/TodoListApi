const User = require("../db/models/user.js");

async function signup(userDetails) {
    try {
        const user = await User.create({
            name     : userDetails.name,
            email    : userDetails.email,
            password : userDetails.password
        });

        if(!user) {
            throw new Error("Bad request");
        }

        return user;
    } catch (error) {
        console.log(error);
    }
}

async function getUserByEmail(emailId) {
    try {

        const user = await User.findOne({
            where : {
                email : emailId
            }
        });

        if(!user) {
            throw new Error("Not Found Error");
        }

        return user;
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    signup,
    getUserByEmail
};