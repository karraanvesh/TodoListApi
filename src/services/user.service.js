const { signup , getUserByEmail } = require("../repositories/user.repository.js");
const { hashPassword } = require("../utils/hashPassword.js");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { authConfig } =  require("../config/server.config.js");

async function signupService(userDetails) {
    try {

        /* Before creating the user , we need to hash the password and store
           the hashed password in the database 
        */

       const plainPassword = userDetails.password

       const hashedPassword = await hashPassword(plainPassword);
        
       userDetails.password = hashedPassword;

       const user = await signup(userDetails);

       return user;
    } catch (error) {
        console.log("From service layer :" , error);
    }
}

async function signinService(email , password) {
    try {
        // Step 1 : Check whether there is any user exists with the given email.

        const user = await getUserByEmail(email);

        // Step 2 : If the user doesn't exists return error as Not found

        if(!user) {
            throw new Error("Not Found Error");
        }
    
        // Step 3 : If the user exists , compare the password with the hashed password in db.

        const isValidPassword = await bcrypt.compare(password , user.password);

        if(!isValidPassword) {
            throw new Error('Bad request');
        }

        // Step 4 : If passwords match , create a jwt token and send the token.

        const payload = {
            email : user.email,
            id    : user.id
        };

        const jwtToken = await jwt.sign(payload , authConfig.secretKey , { algorithm: 'HS256' });

        return jwtToken;
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    signupService,
    signinService
};