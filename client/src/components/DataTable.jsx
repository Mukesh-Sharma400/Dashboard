import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Panel from "./Panel";
import QueryStatus from "./QueryStatus";

/* The rows of a query, which can be sorted, filtered, searched and exported */
const DataTable = ({ query, rows = query.data, columns, search, ...props }) => (
  <Panel sx={{ height: "calc(100vh - 190px)", minHeight: 440 }}>
    {query.isError ? (
      <QueryStatus query={query} />
    ) : (
      <DataGrid
        getRowId={(row) => row._id}
        rows={rows ?? []}
        loading={query.isFetching}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[20, 50, 100]}
        initialState={{
          pagination: { paginationModel: { pageSize: 20 } },
          filter: {
            filterModel: {
              items: [],
              quickFilterValues: search ? [search] : [],
            },
          },
        }}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            printOptions: { disableToolbarButton: true },
          },
        }}
        {...props}
      />
    )}
  </Panel>
);

export default DataTable;
