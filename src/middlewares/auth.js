const jwt = require('jsonwebtoken');
const { forbidden } = require('../utils/httpError');

module.exports = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            throw forbidden();
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id };
        
        next();
    } catch (err) {
        next(forbidden());
    }
};