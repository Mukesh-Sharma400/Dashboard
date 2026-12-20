import { useSearchParams } from "react-router-dom";
import { orderColumns, personColumns } from "columns";
import DataTable from "components/DataTable";
import Page from "components/Page";
import { useGetCustomersQuery } from "state/api";

const COLUMNS = [...personColumns, ...orderColumns];

const Customers = () => {
  const query = useGetCustomersQuery();
  const [params] = useSearchParams();
  const search = params.get("search") ?? "";

  return (
    <Page
      title="Customers"
      subtitle="Everyone with an account, and their orders"
    >
      {/* The key starts the table over when the search box opens a customer. */}
      <DataTable key={search} query={query} columns={COLUMNS} search={search} />
    </Page>
  );
};

export default Customers;
