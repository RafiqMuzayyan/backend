
exports.getCurrentMonthRange = () => {
  const now = new Date();

  return {
    firstDay: new Date(now.getFullYear(), now.getMonth(), 1),
    lastDay: new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59
    ),
  };
};

exports.getLastMonthRange = () => {
  const now = new Date();

  return {
    firstDayLastMonth: new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    ),
    lastDayLastMonth: new Date(
      now.getFullYear(),
      now.getMonth(),
      0,
      23,
      59,
      59
    ),
  };
};