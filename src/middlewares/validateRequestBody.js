function validateRequestBody(req) {

    if(req.body.email && req.body.password) {
        return true;
    }

    return false;
}

module.exports = {
    validateRequestBody
};