const { validateRequestBody } = require("../middlewares/validateRequestBody.js");
const {signupService , signinService} = require("../services/user.service.js");

async function signupHandler(req , res) {

    if(!validateRequestBody(req)) {
        res.status(400).json({
            message : "Bad request error , Please provide email and password",
            data : null,
            success : false
        });
    }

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

async function signinHandler(req , res) {

    if(!validateRequestBody(req)) {
        res.status(400).json({
            message : "Bad request error , Please provide email and password",
            data : null,
            success : false
        });
    }

    const email = req.body.email;
    const password = req.body.password;

    const token = await signinService(email , password);

    if(!token) {

        res.status(400).json({
            message : "Invalid user credentials",
            data    : null,
            success : false
        })

    } else {
        res.status(201).json({
            message : "JWT Token created successfully",
            data    : token,
            success : true
        });
    }
}

module.exports = {
    signupHandler,
    signinHandler
};