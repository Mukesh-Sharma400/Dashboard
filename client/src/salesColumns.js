import { formatFullDay, formatMonth, formatMoney, formatNumber } from "format";

/* The columns of sales tables and downloads */
const metrics = [
  {
    label: "Sales (USD)",
    value: ({ totalSales }) => totalSales,
    format: formatMoney,
    isNumber: true,
  },
  {
    label: "Units sold",
    value: ({ totalUnits }) => totalUnits,
    format: formatNumber,
    isNumber: true,
  },
];

export const dayColumns = [
  { label: "Date", value: ({ date }) => date, format: formatFullDay },
  ...metrics,
];

export const monthColumns = [
  { label: "Month", value: ({ month }) => month, format: formatMonth },
  ...metrics,
];
