import OverallStat from "../models/OverallStat.js";

// The records include 29 February 2021, a day that never existed.
const isRealDate = (text) => {
  const date = new Date(`${text}T00:00:00Z`);
  return !isNaN(date) && date.toISOString().startsWith(text);
};

const add = (records) =>
  records.reduce(
    (sum, { totalSales, totalUnits }) => ({
      totalSales: sum.totalSales + totalSales,
      totalUnits: sum.totalUnits + totalUnits,
    }),
    { totalSales: 0, totalUnits: 0 }
  );

/*
 * The sales of the latest year. Monthly and yearly totals are added up from the
 * daily records, because the totals stored beside them don't match.
 */
export const findSales = async () => {
  const stat = await OverallStat.findOne().sort("-year").lean();
  if (!stat) return null;

  const daily = stat.dailyData
    .filter(({ date }) => isRealDate(date))
    .map(({ date, totalSales, totalUnits }) => ({
      date,
      totalSales,
      totalUnits,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const months = new Map();
  for (const day of daily) {
    const month = day.date.slice(0, 7);
    months.set(month, [...(months.get(month) ?? []), day]);
  }
  const monthly = [...months].map(([month, days]) => ({
    month,
    ...add(days),
  }));

  // The stored amounts don't add up to the sales either, so only their
  // proportions are used.
  const categories = Object.entries(stat.salesByCategory ?? {});
  const categoryTotal = categories.reduce((sum, [, value]) => sum + value, 0);

  return {
    year: stat.year,
    totals: add(daily),
    daily,
    monthly,
    categories: categories
      .map(([category, value]) => ({ category, share: value / categoryTotal }))
      .sort((a, b) => b.share - a.share),
  };
};
