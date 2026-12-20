import { useMemo } from "react";
import { Box } from "@mui/material";
import BarList from "components/BarList";
import CategoryPanel from "components/CategoryPanel";
import ChartPanel from "components/ChartPanel";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import { formatMoney } from "format";
import { useGetProductsQuery, useGetSalesQuery } from "state/api";

const COLUMNS = [
  { label: "Product", value: ({ name }) => name },
  { label: "Category", value: ({ category }) => category },
  {
    label: "Sales (USD)",
    value: ({ yearlySales }) => yearlySales,
    format: formatMoney,
    isNumber: true,
  },
];

const TopProducts = ({ products }) => {
  const ranked = useMemo(
    () => [...products].sort((a, b) => b.yearlySales - a.yearlySales),
    [products]
  );
  return (
    <ChartPanel
      title="Best-selling products"
      subtitle="Top 8 by yearly sales. The table has all of them."
      fileName="product-sales"
      columns={COLUMNS}
      rows={ranked}
      rowKey="_id"
      height={420}
    >
      <BarList
        items={ranked.slice(0, 8).map(({ name, yearlySales }) => ({
          label: name,
          value: yearlySales,
        }))}
        format={formatMoney}
      />
    </ChartPanel>
  );
};

const Breakdown = () => {
  const sales = useGetSalesQuery();
  const products = useGetProductsQuery();

  return (
    <Page title="Breakdown" subtitle="Where the sales come from">
      <Box
        display="grid"
        gap={2}
        gridTemplateColumns={{
          xs: "minmax(0, 1fr)",
          md: "repeat(2, minmax(0, 1fr))",
        }}
      >
        {sales.data ? (
          <CategoryPanel
            categories={sales.data.categories}
            year={sales.data.year}
            height={420}
          />
        ) : (
          <QueryStatus query={sales} />
        )}
        {products.data ? (
          <TopProducts products={products.data} />
        ) : (
          <QueryStatus query={products} />
        )}
      </Box>
    </Page>
  );
};

export default Breakdown;
