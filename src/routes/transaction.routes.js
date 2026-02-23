const express = require('express');
const router = express.Router();

// Import controller functions
const { 
    getAllTransactions, 
    getTransactionById,
    createTransaction,
    deleteTransaction,
    updateTransaction
} = require('../controllers/transaction.controller');    

// Import validation middlewares
const  {validateCreate, validateUpdate, validateParamsId}  = require('../middlewares/transactionValidate');

// Import ownership middleware
const transactionOwnership = require('../middlewares/transactionOwnership');

//fake auth middleware
// const fakeAuth = require('../middlewares/fakeAuth');
// router.use(fakeAuth);

// Real auth middleware
const auth = require('../middlewares/auth');
router.use(auth);

// Apply API rate limiter middleware
const { apiLimiter } = require('../middlewares/rateLimiter');
router.use(apiLimiter)

// Transaction routes
router.get('/', getAllTransactions);
router.get(
    '/:id', 
    validateParamsId, 
    transactionOwnership, 
    getTransactionById
);
router.post(
    '/', 
    validateCreate, 
    createTransaction
);
router.delete(
    '/:id', 
    validateParamsId, 
    transactionOwnership, 
    deleteTransaction
);
router.patch(
    '/:id', 
    validateParamsId, 
    validateUpdate, 
    transactionOwnership, 
    updateTransaction 
);

module.exports = router;