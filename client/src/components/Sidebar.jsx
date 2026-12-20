import {
  Box,
  Drawer,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import {
  AdminPanelSettingsOutlined,
  CalendarMonthOutlined,
  Groups2Outlined,
  HomeOutlined,
  PieChartOutlined,
  PointOfSaleOutlined,
  PublicOutlined,
  ReceiptLongOutlined,
  ShoppingCartOutlined,
  TodayOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";

const WIDTH = 232;

const GROUPS = [
  { links: [["Dashboard", HomeOutlined]] },
  {
    title: "Store",
    links: [
      ["Products", ShoppingCartOutlined],
      ["Customers", Groups2Outlined],
      ["Transactions", ReceiptLongOutlined],
      ["Geography", PublicOutlined],
    ],
  },
  {
    title: "Sales",
    links: [
      ["Overview", PointOfSaleOutlined],
      ["Daily", TodayOutlined],
      ["Monthly", CalendarMonthOutlined],
      ["Breakdown", PieChartOutlined],
    ],
  },
  {
    title: "Management",
    links: [
      ["Admin", AdminPanelSettingsOutlined],
      ["Performance", TrendingUpOutlined],
    ],
  },
];

/* Beside the page on wide screens, and over it on narrow ones */
const Sidebar = ({ isWide, isOpen, onClose }) => (
  <Drawer
    variant={isWide ? "persistent" : "temporary"}
    open={isOpen}
    onClose={onClose}
    sx={{
      width: isWide && isOpen ? WIDTH : 0,
      flexShrink: 0,
      "& .MuiDrawer-paper": { width: WIDTH, px: 1.5, py: 2 },
    }}
  >
    <Typography fontSize="1.125rem" fontWeight={700} px={1.5} mb={1.5}>
      Sales dashboard
    </Typography>
    <Box component="nav" aria-label="Main">
      {GROUPS.map(({ title, links }) => (
        <Box key={title ?? "home"} mb={1.5}>
          {title && (
            <Typography
              variant="body2"
              color="text.secondary"
              px={1.5}
              mb={0.5}
            >
              {title}
            </Typography>
          )}
          <List disablePadding>
            {links.map(([text, Icon]) => (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={`/${text.toLowerCase()}`}
                  onClick={isWide ? undefined : onClose}
                  sx={{
                    borderRadius: 1,
                    py: 0.75,
                    mb: 0.25,
                    "&.active": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    },
                    "&.active .MuiListItemIcon-root": { color: "inherit" },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Icon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    primaryTypographyProps={{ fontWeight: 500 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      ))}
    </Box>
    <Typography
      component="footer"
      variant="body2"
      color="text.secondary"
      px={1.5}
      mt="auto"
    >
      Made by{" "}
      <Link href="https://mukesh-sharma.vercel.app/" color="inherit">
        Mukesh Sharma
      </Link>
    </Typography>
  </Drawer>
);

export default Sidebar;
