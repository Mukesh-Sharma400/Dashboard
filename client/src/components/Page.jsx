import { useEffect } from "react";
import { Box, Typography } from "@mui/material";

const Page = ({ title, subtitle, actions, children }) => {
  useEffect(() => {
    document.title = `${title} | Sales dashboard`;
  }, [title]);

  return (
    <Box component="main" px={{ xs: 2, sm: 3 }} pb={3}>
      <Box
        display="flex"
        flexWrap="wrap"
        justifyContent="space-between"
        alignItems="center"
        gap={2}
        mb={2.5}
      >
        <Box>
          <Typography variant="h1">{title}</Typography>
          <Typography color="text.secondary" mt={0.5}>
            {subtitle}
          </Typography>
        </Box>
        {actions}
      </Box>
      {children}
    </Box>
  );
};

export default Page;
