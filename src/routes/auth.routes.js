const express = require('express');
const router = express.Router();
const { register, login, logout, me, refreshToken } = require('../controllers/auth.controller');
const auth = require('../middlewares/auth');
const { validateRegister } = require('../middlewares/authValidate');
const { loginLimiter, refreshLimiter } = require('../middlewares/rateLimiter');

router.post('/register', validateRegister, register);
router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.post('/refresh', refreshLimiter, refreshToken);
router.get('/me', auth, me);

module.exports = router;
