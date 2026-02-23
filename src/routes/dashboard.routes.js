const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');
router.use(auth);

// Apply API rate limiter middleware
const { apiLimiter } = require('../middlewares/rateLimiter');
const { getDashboard } = require('../controllers/dashboard.controller');
router.use(apiLimiter)

router.get('/', getDashboard)

module.exports = router;