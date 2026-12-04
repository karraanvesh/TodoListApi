const { signup } = require("../repositories/user.repository.js");
const hashPassword = require("../utils/hashPassword.js");

async function signupService(userDetails) {
    try {

        // 1. Before creating the user , we need to hash the password and store the 
        // hashed password in the database.

        const plainPassword = userDetails.password

        const hashedPassword = await hashPassword(plainPassword);
        
       userDetails.password = hashedPassword;

       const user = await signup(userDetails);

       return user;
    } catch (error) {
        console.log("From service layer :" , error);
    }
}

module.exports = {
    signupService
};