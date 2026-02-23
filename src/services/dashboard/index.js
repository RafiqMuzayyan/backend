// services/dashboard/index.js

const { getDateRange } = require("./range.service");
const {
  getCurrentMonthTransactions,
  calculateSummary,
} = require("./summary.service");
const {
  getLastMonthAggregate,
  calculateComparison,
} = require("./comparison.service");
const { calculateChart } = require("./chart.service");
const { getExpenseBreakdown } = require("./breakdown.service");
const { getTopExpense, getTopIncome } = require("./top.service");

exports.getDashboardDynamic = async ({
  userId,
  include = [],
  period = "monthly_weeks",
  range = "this_month",
  start,
  end,
}) => {
  const response = {};

  const { startDate, endDate } = getDateRange({
    range,
    start,
    end,
  });

  const needTransactions =
    include.includes("summary") ||
    include.includes("chart") ||
    include.includes("recent");

  let transactions = [];

  if (needTransactions) {
    transactions = await getCurrentMonthTransactions(userId, {
      firstDay: startDate,
      lastDay: endDate,
    });
  }

  /* ================= SUMMARY ================= */
  if (include.includes("summary")) {
    const summary = calculateSummary(transactions);
    // hitung comparison hanya kalau summary diminta
    const lastRange = getDateRange({ range: "this_month" }); // atau sesuai kebutuhan
    const lastAggregate = await getLastMonthAggregate(userId, lastRange);

    const comparison = calculateComparison(
      summary.balance,
      lastAggregate
    );

    response.summary = {
      ...summary,
      comparison,
    };
  }

  /* ================= BREAKDOWN ================= */
  if (include.includes("breakdown")) {
    response.breakdown = await getExpenseBreakdown(
      userId,
      { startDate, endDate }
    );
  }

  /* ================= TOP EXPENSE ================= */
  if (include.includes("top_expense")) {
    response.topExpense = await getTopExpense(
      userId,
      { startDate, endDate }
    );
  }

  /* ================= TOP INCOME ================= */
  if (include.includes("top_income")) {
    response.topIncome = await getTopIncome(
      userId,
      { startDate, endDate }
    );
  }

  /* ================= CHART ================= */
  if (include.includes("chart")) {
    response.chart = calculateChart(transactions, period);
  }

  /* ================= RECENT ================= */
  if (include.includes("recent")) {
    response.recentTransactions = transactions.slice(0, 5);
  }

  return response;
};