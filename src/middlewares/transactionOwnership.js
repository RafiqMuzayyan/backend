const prisma = require("../lib/db");
const { notFound, forbidden } = require("../utils/httpError");

module.exports = async (req, res, next) => {
    try {
        //inisialisasi variabel
        const id = req.params.id;
        const userId = req.user.id;

        const transaction = await prisma.transaction.findUnique({
            where: {
                id
            }
        });
        if (!transaction) {
            throw notFound('transaction not found');
        }
        if (transaction.userId !== userId) {
            throw forbidden('You do not have access to this transaction');
        }
        req.transaction = transaction;
        next()
    } catch (err) {
        next(err);
    }
}