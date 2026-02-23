const prisma = require('../lib/db');
const { unauthorized } = require('../utils/httpError');

// Get all transactions
exports.getAllTransactions = async (req, res, next) => {
    try{
        const transactions = await prisma.transaction.findMany({
            where: {
                userId: req.user.id
            }
        });
        res.json(transactions);
    } catch (err){
        next(err);
    }
}

// Get transaction by ID
exports.getTransactionById = async (req, res, next) => {
    try{
        const id = req.params.id;
        const transaction = await prisma.transaction.findUnique({
            where: {
                id
            }
        })  
        res.json(transaction);
    } catch (err){
        next(err);
    }
}

// Create a new transaction
exports.createTransaction = async (req, res, next) => {

    try {
        if (!req.user || !req.user.id) {
            throw unauthorized();
        }
        const {date, ...rest} = req.body
        const newTransaction = await prisma.transaction.create({
            data: {
                ...rest,
                date: new Date(date),
                userId: req.user.id
            }
        })
        res.status(201).json(newTransaction);
    } catch (err){
        next(err);
    }
}

// Delete an transaction by ID
exports.deleteTransaction = async (req, res, next) => {
    try{
        const id = req.params.id;
        
        await prisma.transaction.delete({
            where: {
                id
            }
        });
        res.json({message: 'transaction deleted successfully'});
    } catch (err){
        next(err);
    }
}

//Update an transaction by ID
exports.updateTransaction = async (req, res, next) => {

    try{
        const id = req.params.id;
        const { date, ...rest } = req.body;

        const updateData = {
        ...rest,
        };

        // kalau date dikirim baru convert
        if (date) {
        updateData.date = new Date(date);
        }
        
        const updatetTransaction = await prisma.transaction.update({
            where: {
                id
            },
            data: updateData
        })
    
        res.json({
            message: 'transaction updated successfully',
            data: updatetTransaction
        });
    } catch (err){
        next(err);
    }

}