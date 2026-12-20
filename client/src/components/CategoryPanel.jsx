import { formatPercent } from "format";
import BarList from "./BarList";
import ChartPanel from "./ChartPanel";

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

const COLUMNS = [
  { label: "Category", value: ({ category }) => capitalize(category) },
  {
    label: "Share of sales",
    value: ({ share }) => share,
    format: formatPercent,
    isNumber: true,
  },
];

const CategoryPanel = ({ categories, year, height }) => (
  <ChartPanel
    title="Sales by category"
    subtitle={`Share of sales in ${year}`}
    fileName={`sales-by-category-${year}`}
    columns={COLUMNS}
    rows={categories}
    rowKey="category"
    height={height}
  >
    <BarList
      items={categories.map(({ category, share }) => ({
        label: capitalize(category),
        value: share,
      }))}
      format={formatPercent}
    />
  </ChartPanel>
);

export default CategoryPanel;
