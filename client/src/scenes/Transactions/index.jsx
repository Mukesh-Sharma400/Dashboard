import { useState } from "react";
import { TextField } from "@mui/material";
import { transactionColumns } from "columns";
import DataTable from "components/DataTable";
import Page from "components/Page";
import { useDebounced } from "hooks";
import { useGetTransactionsQuery } from "state/api";

// The server sorts by these.
const COLUMNS = transactionColumns.map((column) => ({
  ...column,
  sortable: column.field !== "email",
}));

const Transactions = () => {
  const [pagination, setPagination] = useState({ page: 0, pageSize: 20 });
  const [sortModel, setSortModel] = useState([
    { field: "createdAt", sort: "desc" },
  ]);
  const [text, setText] = useState("");
  const search = useDebounced(text.trim());
  const [sort] = sortModel;

  const query = useGetTransactionsQuery({
    ...pagination,
    sort: sort?.field,
    order: sort?.sort,
    search,
  });

  return (
    <Page
      title="Transactions"
      subtitle="Every order, from all customers"
      actions={
        <TextField
          type="search"
          size="small"
          label="Customer name or email"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setPagination((old) => ({ ...old, page: 0 }));
          }}
          sx={{ width: 260 }}
        />
      }
    >
      <DataTable
        query={query}
        rows={query.data?.transactions}
        rowCount={query.data?.total ?? 0}
        columns={COLUMNS}
        paginationMode="server"
        paginationModel={pagination}
        onPaginationModelChange={setPagination}
        sortingMode="server"
        sortModel={sortModel}
        onSortModelChange={setSortModel}
        disableColumnFilter
        slots={{}}
      />
    </Page>
  );
};

export default Transactions;
