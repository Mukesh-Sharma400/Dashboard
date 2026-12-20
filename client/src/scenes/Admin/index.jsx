import { personColumns } from "columns";
import DataTable from "components/DataTable";
import Page from "components/Page";
import { useGetAdminsQuery } from "state/api";

const ROLES = { admin: "Admin", superadmin: "Super admin" };

const COLUMNS = [
  ...personColumns,
  {
    field: "role",
    headerName: "Role",
    width: 120,
    valueGetter: ({ value }) => ROLES[value],
  },
];

const Admin = () => (
  <Page title="Admins" subtitle="Everyone who can manage the store">
    <DataTable query={useGetAdminsQuery()} columns={COLUMNS} />
  </Page>
);

export default Admin;
