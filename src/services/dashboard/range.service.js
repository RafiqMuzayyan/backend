// services/dashboard/range.service.js

const parseCustomDate = (dateStr) => {
  // format: DD/MM/YYYY
  const [day, month, year] = dateStr.split("/");
  return new Date(year, month - 1, day);
};

exports.getDateRange = ({ range, start, end }) => {
  const now = new Date();

  switch (range) {
    case "this_week": {
      const first = new Date(now);
      first.setDate(now.getDate() - now.getDay());

      const last = new Date(first);
      last.setDate(first.getDate() + 6);
      last.setHours(23, 59, 59);

      return { startDate: first, endDate: last };
    }

    case "this_year": {
      return {
        startDate: new Date(now.getFullYear(), 0, 1),
        endDate: new Date(now.getFullYear(), 11, 31, 23, 59, 59),
      };
    }

    case "custom": {
      if (!start || !end) {
        throw new Error("Custom range requires start and end date");
      }

      const startDate = parseCustomDate(start);
      const endDate = parseCustomDate(end);
      endDate.setHours(23, 59, 59);

      return { startDate, endDate };
    }

    case "this_month":
    default: {
      return {
        startDate: new Date(now.getFullYear(), now.getMonth(), 1),
        endDate: new Date(
          now.getFullYear(),
          now.getMonth() + 1,
          0,
          23,
          59,
          59
        ),
      };
    }
  }
};