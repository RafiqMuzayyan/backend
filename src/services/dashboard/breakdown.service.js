// services/dashboard/breakdown.service.js
const prisma = require("../../lib/db");

exports.getExpenseBreakdown = async (userId, range) => {
  const result = await prisma.transaction.groupBy({
    by: ["category"],
    where: {
      userId,
      type: "EXPENSE",
      date: {
        gte: range.startDate,
        lte: range.endDate,
      },
    },
    _sum: {
      amount: true,
    },
  });

  const total = result.reduce(
    (acc, cur) => acc + (cur._sum.amount || 0),
    0
  );

  return {
    total,
    categories: result.map((item) => ({
      category: item.category,
      amount: item._sum.amount || 0,
      percentage:
        total === 0
          ? 0
          : Number(
              (((item._sum.amount || 0) / total) * 100).toFixed(0)
            ),
    })),
  };
};