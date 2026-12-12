
const errorHandler = (err, req, res, next) => {
    console.error(err.message);

    const statusCode = res.statusCode >= 400
        ? res.statusCode
        : 500;

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? "Internal Server Error"
            : err.message
    });
};

module.exports = errorHandler;
