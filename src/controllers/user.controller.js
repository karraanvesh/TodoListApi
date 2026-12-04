const {signupService} = require("../services/user.service.js");

async function signupHandler(req , res) {

    const user = await signupService(req.body);

    if(!user) {
        res.status(400).json({
            message : "Invalid user credentials",
            data : null,
            success : false
        });
    } else {
        res.status(201).json({
        message : "User created successfully",
        data : user,
        success : true
    });

    }
    
}

module.exports = {
    signupHandler
};