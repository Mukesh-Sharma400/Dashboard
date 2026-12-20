import { useMemo, useState } from "react";
import { Box, MenuItem, Rating, TextField, Typography } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import Page from "components/Page";
import Panel from "components/Panel";
import QueryStatus from "components/QueryStatus";
import { formatCents, formatMoney, formatNumber } from "format";
import { useGetProductsQuery } from "state/api";

const LOW_SUPPLY = 250;

const SORTS = {
  name: { label: "Name", compare: (a, b) => a.name.localeCompare(b.name) },
  sales: {
    label: "Best selling",
    compare: (a, b) => b.yearlySales - a.yearlySales,
  },
  rating: { label: "Highest rated", compare: (a, b) => b.rating - a.rating },
  priceLow: { label: "Lowest price", compare: (a, b) => a.price - b.price },
  priceHigh: { label: "Highest price", compare: (a, b) => b.price - a.price },
  supply: { label: "Lowest supply", compare: (a, b) => a.supply - b.supply },
};

const Fact = ({ label, children }) => (
  <Box display="flex" justifyContent="space-between" gap={2}>
    <Typography component="dt" variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography component="dd" variant="body2" m={0} fontWeight={500}>
      {children}
    </Typography>
  </Box>
);

const Product = ({ product }) => (
  <Panel
    component="article"
    sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1 }}
  >
    <Box display="flex" justifyContent="space-between" gap={2}>
      <Typography variant="h2">{product.name}</Typography>
      <Typography fontWeight={600}>{formatCents(product.price)}</Typography>
    </Box>
    <Box display="flex" alignItems="center" gap={1}>
      <Rating
        value={product.rating}
        precision={0.1}
        size="small"
        readOnly
        sx={{ color: "chart.mark" }}
      />
      <Typography variant="body2" color="text.secondary">
        {product.rating.toFixed(1)}, {product.category}
      </Typography>
    </Box>
    <Typography variant="body2" mb="auto">
      {product.description}
    </Typography>
    <Box
      component="dl"
      display="grid"
      gap={0.5}
      m={0}
      pt={1.5}
      borderTop={1}
      borderColor="divider"
    >
      <Fact label="In supply">
        {formatNumber(product.supply)}
        {product.supply < LOW_SUPPLY && " (low)"}
      </Fact>
      <Fact label="Yearly sales">{formatMoney(product.yearlySales)}</Fact>
      <Fact label="Yearly units sold">{formatNumber(product.yearlyUnits)}</Fact>
    </Box>
  </Panel>
);

const Products = () => {
  const query = useGetProductsQuery();
  const { data } = query;
  const [params, setParams] = useSearchParams();
  const search = params.get("search") ?? "";
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("name");

  const categories = useMemo(
    () => [...new Set(data?.map((product) => product.category))].sort(),
    [data]
  );
  const products = useMemo(() => {
    const text = search.trim().toLowerCase();
    return (data ?? [])
      .filter(
        (product) =>
          (category === "all" || product.category === category) &&
          `${product.name} ${product.description}`.toLowerCase().includes(text)
      )
      .sort(SORTS[sort].compare);
  }, [data, search, category, sort]);

  return (
    <Page title="Products" subtitle="Prices, supply and sales of every product">
      {data ? (
        <>
          <Box display="flex" flexWrap="wrap" gap={1.5} mb={2}>
            <TextField
              type="search"
              size="small"
              label="Find a product"
              value={search}
              onChange={({ target }) =>
                setParams(target.value ? { search: target.value } : {}, {
                  replace: true,
                })
              }
            />
            <TextField
              select
              size="small"
              label="Category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              sx={{ minWidth: 140 }}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              size="small"
              label="Sort by"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              sx={{ minWidth: 150 }}
            >
              {Object.entries(SORTS).map(([key, { label }]) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
          </Box>
          {products.length ? (
            <Box
              display="grid"
              gridTemplateColumns="repeat(auto-fill, minmax(min(280px, 100%), 1fr))"
              gap={2}
            >
              {products.map((product) => (
                <Product key={product._id} product={product} />
              ))}
            </Box>
          ) : (
            <Typography py={6} textAlign="center">
              No products match. Try another name or category.
            </Typography>
          )}
        </>
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Products;
