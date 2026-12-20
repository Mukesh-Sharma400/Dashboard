import {
  formatCents,
  formatCountry,
  formatDateTime,
  formatPhone,
} from "format";

const number = { type: "number", align: "right", headerAlign: "right" };

export const personColumns = [
  { field: "name", headerName: "Name", flex: 1, minWidth: 130 },
  { field: "email", headerName: "Email", flex: 1.5, minWidth: 220 },
  {
    field: "phoneNumber",
    headerName: "Phone",
    flex: 1,
    minWidth: 140,
    valueGetter: ({ value }) => formatPhone(value),
  },
  {
    field: "country",
    headerName: "Country",
    flex: 1,
    minWidth: 140,
    valueGetter: ({ value }) => formatCountry(value),
  },
  { field: "occupation", headerName: "Occupation", flex: 1.3, minWidth: 190 },
];

export const orderColumns = [
  { field: "orderCount", headerName: "Orders", width: 90, ...number },
  {
    field: "totalSpent",
    headerName: "Total spent",
    width: 130,
    valueFormatter: ({ value }) => formatCents(value),
    ...number,
  },
];

export const transactionColumns = [
  { field: "customer", headerName: "Customer", flex: 1, minWidth: 140 },
  { field: "email", headerName: "Email", flex: 1.5, minWidth: 220 },
  {
    field: "createdAt",
    headerName: "Date",
    flex: 1.2,
    minWidth: 190,
    valueFormatter: ({ value }) => formatDateTime(value),
  },
  { field: "productCount", headerName: "Products", width: 100, ...number },
  {
    field: "cost",
    headerName: "Total",
    width: 130,
    valueFormatter: ({ value }) => formatCents(value),
    ...number,
  },
];
