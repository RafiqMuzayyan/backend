const { badRequest } = require("../utils/httpError");
const { isEmail } = require("../utils/regex");

exports.validateRegister = (req, res, next) => {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return next(
                badRequest('Name, email, and password are required')
            );
        }
        if (name.length < 3 || name.length > 50) {
            return next(
                badRequest('Name must be between 3 and 50 characters')
            );
        }
        if (password.length < 6) {
            return next(
                badRequest('Password must be at least 6 characters')
            );
        }
        if (email.length > 100 || isEmail(email) === false) {
            return next(
                badRequest('Must be a valid email')
            );
        }
        next();
}