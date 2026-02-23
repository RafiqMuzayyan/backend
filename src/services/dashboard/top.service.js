// services/dashboard/top.service.js
const prisma = require("../../lib/db");

exports.getTopExpense = async (userId, range) => {
  return prisma.transaction.findFirst({
    where: {
      userId,
      type: "EXPENSE",
      date: {
        gte: range.startDate,
        lte: range.endDate,
      },
    },
    orderBy: {
      amount: "desc",
    },
  });
};

exports.getTopIncome = async (userId, range) => {
  return prisma.transaction.findFirst({
    where: {
      userId,
      type: "INCOME",
      date: {
        gte: range.startDate,
        lte: range.endDate,
      },
    },
    orderBy: {
      amount: "desc",
    },
  });
};