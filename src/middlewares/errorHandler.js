module.exports = (err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    let message = err.message

    if (statusCode === 500) {
        message = 'Internal Server Error';
    }

    res.status(statusCode).json({
        message
    });
};