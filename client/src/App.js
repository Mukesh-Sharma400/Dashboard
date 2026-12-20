import { lazy, useMemo } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "components/Layout";
import { themeSettings } from "theme";

// Each page is only downloaded once it is opened.
const Admin = lazy(() => import("scenes/Admin"));
const Breakdown = lazy(() => import("scenes/Breakdown"));
const Customers = lazy(() => import("scenes/Customers"));
const Daily = lazy(() => import("scenes/Daily"));
const Dashboard = lazy(() => import("scenes/Dashboard"));
const Geography = lazy(() => import("scenes/Geography"));
const Monthly = lazy(() => import("scenes/Monthly"));
const Overview = lazy(() => import("scenes/Overview"));
const Performance = lazy(() => import("scenes/Performance"));
const Products = lazy(() => import("scenes/Products"));
const Transactions = lazy(() => import("scenes/Transactions"));

function App() {
  const mode = useSelector((state) => state.global.mode);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/geography" element={<Geography />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/daily" element={<Daily />} />
            <Route path="/monthly" element={<Monthly />} />
            <Route path="/breakdown" element={<Breakdown />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
