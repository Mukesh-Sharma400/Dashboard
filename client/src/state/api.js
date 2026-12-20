import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL =
  process.env.REACT_APP_API_URL ||
  "https://dashboard-backend-x5nm.onrender.com";

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  reducerPath: "adminApi",
  endpoints: (build) => ({
    getDashboard: build.query({ query: () => "general/dashboard" }),
    search: build.query({
      query: (q) => ({ url: "general/search", params: { q } }),
    }),
    getProducts: build.query({ query: () => "client/products" }),
    getCustomers: build.query({ query: () => "client/customers" }),
    getTransactions: build.query({
      query: (params) => ({ url: "client/transactions", params }),
    }),
    getGeography: build.query({ query: () => "client/geography" }),
    getSales: build.query({ query: () => "sales/sales" }),
    getAdmins: build.query({ query: () => "management/admins" }),
    getAffiliates: build.query({ query: () => "management/affiliates" }),
    getPerformance: build.query({
      query: (id) => `management/performance/${id}`,
    }),
  }),
});

export const {
  useGetDashboardQuery,
  useSearchQuery,
  useGetProductsQuery,
  useGetCustomersQuery,
  useGetTransactionsQuery,
  useGetGeographyQuery,
  useGetSalesQuery,
  useGetAdminsQuery,
  useGetAffiliatesQuery,
  useGetPerformanceQuery,
} = api;
