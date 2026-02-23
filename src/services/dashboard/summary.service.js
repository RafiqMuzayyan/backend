
const prisma = require("../../lib/db");

exports.getCurrentMonthTransactions = async (userId, range) => {
  return prisma.transaction.findMany({
    where: {
      userId,
      date: {
        gte: range.firstDay,
        lte: range.lastDay,
      },
    },
    orderBy: { date: "desc" },
  });
};

exports.calculateSummary = (transactions) => {
  const incomeTransactions = transactions.filter(
    (t) => t.type === "INCOME"
  );
  const expenseTransactions = transactions.filter(
    (t) => t.type === "EXPENSE"
  );

  const totalIncome = incomeTransactions.reduce(
    (acc, cur) => acc + cur.amount,
    0
  );

  const totalExpense = expenseTransactions.reduce(
    (acc, cur) => acc + cur.amount,
    0
  );

  const balance = totalIncome - totalExpense;

  return {
    totalTransactions: transactions.length,
    incomeCount: incomeTransactions.length,
    expenseCount: expenseTransactions.length,
    totalIncome,
    totalExpense,
    balance,
  };
};