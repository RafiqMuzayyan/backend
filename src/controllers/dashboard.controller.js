const prisma = require("../lib/db");
const dashboardService = require("../services/dashboard");

exports.getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const include = req.query.include
      ? req.query.include.split(",")
      : ["summary", "chart", "recent"];

    const period = req.query.period || "monthly_weeks";
    const range = req.query.range || "this_month";

    const { start, end } = req.query;

    const data = await dashboardService.getDashboardDynamic({
      userId,
      include,
      period,
      range,
      start,
      end,
    });

    res.json(data);
  } catch (err) {
    next(err);
  }
};
