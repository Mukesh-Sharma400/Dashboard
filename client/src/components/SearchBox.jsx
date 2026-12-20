import { useMemo, useState } from "react";
import {
  Autocomplete,
  Box,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDebounced } from "hooks";
import { useSearchQuery } from "state/api";

/* Finds a customer or product and opens it on its page */
const SearchBox = () => {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const query = useDebounced(text.trim());
  const { currentData, isFetching, isError } = useSearchQuery(query, {
    skip: !query,
  });

  const options = useMemo(() => {
    if (!query || !currentData) return [];
    return [
      ...currentData.customers.map(({ _id, name, email }) => ({
        id: _id,
        group: "Customers",
        name,
        detail: email,
        to: `/customers?search=${encodeURIComponent(email)}`,
      })),
      ...currentData.products.map(({ _id, name, category }) => ({
        id: _id,
        group: "Products",
        name,
        detail: category,
        to: `/products?search=${encodeURIComponent(name)}`,
      })),
    ];
  }, [query, currentData]);

  return (
    <Autocomplete
      sx={{ flex: 1, maxWidth: 380 }}
      size="small"
      open={Boolean(text.trim())}
      forcePopupIcon={false}
      value={null}
      inputValue={text}
      onInputChange={(event, value, reason) =>
        setText(reason === "input" ? value : "")
      }
      onChange={(event, option) => option && navigate(option.to)}
      options={options}
      filterOptions={(found) => found}
      groupBy={({ group }) => group}
      getOptionLabel={({ name }) => name}
      isOptionEqualToValue={(a, b) => a.id === b.id}
      loading={isFetching || query !== text.trim()}
      noOptionsText={
        isError ? "Can't search right now." : "No customers or products found."
      }
      renderOption={(props, { id, name, detail }) => (
        <li {...props} key={id}>
          <Box minWidth={0}>
            <Typography noWrap>{name}</Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {detail}
            </Typography>
          </Box>
        </li>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search customers and products"
          inputProps={{
            ...params.inputProps,
            "aria-label": "Search customers and products",
          }}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
            sx: { bgcolor: "background.paper" },
          }}
        />
      )}
    />
  );
};

export default SearchBox;
