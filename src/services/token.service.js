const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const ACCESS_TTL = process.env.ACCESS_TTL; //Batas waktu token akses
const REFRESH_TTL_MS = Number(process.env.REFRESH_TTL_MS); //Batas waktu token refresh
const JWT_SECRET = process.env.JWT_SECRET; 

exports.tokenService = {

    // Generate JWT access token
    generateAccess(userId) {
        return jwt.sign(
            { id: userId },  // user ID payload
            JWT_SECRET, // secret key
            { expiresIn: ACCESS_TTL } // token expiry
        );
    },

    // Generate secure random refresh token
    generateRefresh() {
        return crypto
            .randomBytes(64) // 64 bytes = 512 bits
            .toString('hex'); // convert to hex string
    },

    // Hash token using SHA-256
    hash(token) {
        return crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');
    },

    // Calculate refresh token expiry date
    refreshExpiryDate() {
        return new Date(Date.now() + REFRESH_TTL_MS); // current time + 7 days
    }
}

