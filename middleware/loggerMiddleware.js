const loggerMiddleware = (req, res, next) => {
    console.log("functioning");

    next();
};

module.exports = loggerMiddleware;