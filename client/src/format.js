const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const cents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const number = new Intl.NumberFormat("en-US");
const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});
const countries = new Intl.DisplayNames("en", { type: "region" });

export const formatMoney = (value) => money.format(value);
export const formatCents = (value) => cents.format(value);
export const formatNumber = (value) => number.format(value);
export const formatPercent = (value) => percent.format(value);
export const formatCountry = (code) => (code ? countries.of(code) : "");

export const formatPhone = (value = "") =>
  value.replace(/^(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3");

/* Sales records are dated without a time, so they are read as UTC */
const utc = (options) => {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    ...options,
  });
  return (value) => format.format(new Date(value));
};
export const formatDay = utc({ day: "numeric", month: "short" });
export const formatFullDay = utc({
  day: "numeric",
  month: "short",
  year: "numeric",
});
export const formatMonth = utc({ month: "long" });
export const formatShortMonth = utc({ month: "short" });

/* When something happened, in the viewer's own time zone */
export const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

/* What can be plotted from a sales record */
export const METRICS = {
  totalSales: {
    label: "Sales",
    format: formatMoney,
    formatTick: (value) => `$${compact.format(value)}`,
  },
  totalUnits: {
    label: "Units sold",
    format: formatNumber,
    formatTick: (value) => compact.format(value),
  },
};
