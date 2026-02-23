const prisma = require("../../lib/db");

exports.getLastMonthAggregate = async (userId, range) => {
  return prisma.transaction.groupBy({
    by: ["type"],
    where: {
      userId,
      date: {
        gte: range.firstDayLastMonth,
        lte: range.lastDayLastMonth,
      },
    },
    _sum: { amount: true },
  });
};

exports.calculateComparison = (currentBalance, lastAggregate) => {
  let lastIncome = 0;
  let lastExpense = 0;

  lastAggregate.forEach((item) => {
    if (item.type === "INCOME")
      lastIncome = item._sum.amount || 0;
    if (item.type === "EXPENSE")
      lastExpense = item._sum.amount || 0;
  });

  const lastBalance = lastIncome - lastExpense;

  const calculatePercentageChange = (current, previous) => {
    if (previous === 0) return current === 0 ? 0 : 100;
    return ((current - previous) / previous) * 100;
  };

  const balanceChangePercent = calculatePercentageChange(
    currentBalance,
    lastBalance
  );

  let trend = "STABLE";
  if (currentBalance > lastBalance) trend = "UP";
  if (currentBalance < lastBalance) trend = "DOWN";

  return {
    lastMonthBalance: lastBalance,
    balanceChangePercent: Number(balanceChangePercent.toFixed(2)),
    trend,
  };
};