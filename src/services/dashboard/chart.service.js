// services/dashboard/chart.service.js

exports.calculateChart = (transactions, period) => {
  switch (period) {
    case "monthly_weeks":
      return calculateMonthlyWeeks(transactions);

    case "monthly_days":
      return calculateMonthlyDays(transactions);

    case "weekly_days":
      return calculateWeeklyDays(transactions);

    case "yearly_months":
      return calculateYearlyMonths(transactions);

    default:
      return calculateMonthlyWeeks(transactions);
  }
};

/* ===============================
   1️⃣ BULAN → 4 MINGGU
================================= */
const calculateMonthlyWeeks = (transactions) => {
  const weeks = Array.from({ length: 4 }, (_, i) => ({
    label: `Week ${i + 1}`,
    income: 0,
    expense: 0,
  }));

  transactions.forEach((t) => {
    const day = new Date(t.date).getDate();
    let index = Math.floor((day - 1) / 7);
    if (index > 3) index = 3;

    if (t.type === "INCOME") weeks[index].income += t.amount;
    else weeks[index].expense += t.amount;
  });

  return weeks;
};

/* ===============================
   2️⃣ BULAN → PER HARI (30/31)
================================= */
const calculateMonthlyDays = (transactions) => {
  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();

  const days = Array.from({ length: daysInMonth }, (_, i) => ({
    label: `${i + 1}`,
    income: 0,
    expense: 0,
  }));

  transactions.forEach((t) => {
    const day = new Date(t.date).getDate() - 1;

    if (t.type === "INCOME") days[day].income += t.amount;
    else days[day].expense += t.amount;
  });

  return days;
};

/* ===============================
   3️⃣ 7 HARI TERAKHIR
================================= */
const calculateWeeklyDays = (transactions) => {
  const today = new Date();
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - (6 - i));

    return {
      label: d.toLocaleDateString("en-GB", { weekday: "short" }),
      dateKey: d.toISOString().split("T")[0],
      income: 0,
      expense: 0,
    };
  });

  transactions.forEach((t) => {
    const dateKey = new Date(t.date).toISOString().split("T")[0];

    const dayObj = last7.find((d) => d.dateKey === dateKey);
    if (!dayObj) return;

    if (t.type === "INCOME") dayObj.income += t.amount;
    else dayObj.expense += t.amount;
  });

  return last7.map(({ label, income, expense }) => ({
    label,
    income,
    expense,
  }));
};

/* ===============================
   4️⃣ SETAHUN → 12 BULAN
================================= */
const calculateYearlyMonths = (transactions) => {
  const months = Array.from({ length: 12 }, (_, i) => ({
    label: new Date(0, i).toLocaleString("en", { month: "short" }),
    income: 0,
    expense: 0,
  }));

  transactions.forEach((t) => {
    const monthIndex = new Date(t.date).getMonth();

    if (t.type === "INCOME") months[monthIndex].income += t.amount;
    else months[monthIndex].expense += t.amount;
  });

  return months;
};