const rateLimit = require('express-rate-limit');

exports.loginLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 15, // limit each IP to 5 requests per windowMs
    message: {
        message: 'Too many login attempts, please try again later.'
    }
});

exports.refreshLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200, // limit each IP to 20 requests per windowMs
    message: {
        message: 'Too many token refresh attempts, please try again later.'
    }
})

exports.apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 600, // limit each IP to 60 requests per windowMs
    message: {
        message: 'Too many requests, please try again later.'
    }
})