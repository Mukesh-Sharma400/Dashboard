import { Suspense, useEffect, useState } from "react";
import { Box, IconButton, Tooltip, useMediaQuery } from "@mui/material";
import {
  DarkModeOutlined,
  LightModeOutlined,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import { toggleMode } from "state";
import SearchBox from "./SearchBox";
import Sidebar from "./Sidebar";

const Layout = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const mode = useSelector((state) => state.global.mode);
  const isWide = useMediaQuery("(min-width:1000px)", { noSsr: true });
  const [isSidebarOpen, setIsSidebarOpen] = useState(isWide);
  const modeLabel = `Switch to ${mode === "dark" ? "light" : "dark"} mode`;

  useEffect(() => setIsSidebarOpen(isWide), [isWide]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box display="flex" minHeight="100vh">
      <Sidebar
        isWide={isWide}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <Box flex={1} minWidth={0}>
        <Box
          component="header"
          display="flex"
          alignItems="center"
          gap={1}
          px={{ xs: 1, sm: 2 }}
          py={1.5}
          mb={1}
        >
          <IconButton
            aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <MenuIcon />
          </IconButton>
          <SearchBox />
          <Tooltip title={modeLabel}>
            <IconButton
              aria-label={modeLabel}
              onClick={() => dispatch(toggleMode())}
              sx={{ ml: "auto" }}
            >
              {mode === "dark" ? <LightModeOutlined /> : <DarkModeOutlined />}
            </IconButton>
          </Tooltip>
        </Box>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </Box>
    </Box>
  );
};

export default Layout;
