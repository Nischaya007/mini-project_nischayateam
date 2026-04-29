const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {

    const token = req.header("Authorization");

    if (!token) {
        const error = new Error("No token, access denied");
        error.status = 401;
        return next(error);
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        next(err);
    }
};
