exports.forbidden = (message = 'Forbidden') => {
    const error = new Error(message);
    error.statusCode = 403;
    return error;
}

exports.notFound = (message = 'Not Found') => {
    const error = new Error(message);
    error.statusCode = 404;
    return error;
}

exports.badRequest = (message = 'Bad Request') => {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
}

exports.unauthorized = (message = 'Unauthorized') => {
    const error = new Error(message);
    error.statusCode = 401;
    return error;
}

exports.internalServerError = (message = 'Internal Server Error') => {
    const error = new Error(message);
    error.statusCode = 500;
    return error;
}
