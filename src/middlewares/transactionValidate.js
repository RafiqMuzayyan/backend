exports.validateParamsId = (req, res, next) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0){
        return next({
            statusCode: 400,
            message: 'Invalid ID'
        })
    }
    req.params.id = id;
    next();
}
exports.validateCreate = (req, res, next) => {
    const { title, amount } = req.body;

    if(!title && !amount){
        return next({
            statusCode: 400,
            message: 'Title or amount is required'
        })
    }

    if(
        !Number.isInteger(amount) ||
        amount <= 0 || 
        amount > 2000000000
    ){
        return next({
            statusCode: 400,
            message: 'amount not a valid number'
        });
    }

    next();
}
exports.validateUpdate = (req, res, next) => {
    const { amount } = req.body;

    if (amount !== undefined) {
        if(
            !Number.isInteger(amount) ||
            amount <= 0 || 
            amount > 2000000000
        ){
            return next({
                statusCode: 400,
                message: 'amount not a valid number'
            });
        }
    }

    next();
}

