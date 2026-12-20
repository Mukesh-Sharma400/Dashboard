import { Box, Typography } from "@mui/material";
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
import { formatPercent } from "format";
import Panel from "./Panel";

/* A number, and how much it changed if there is an earlier one to compare to */
const StatTile = ({ label, value, current, previous, versus, note }) => {
  const change = previous ? current / previous - 1 : null;
  const isUp = change >= 0;
  const Arrow = isUp ? ArrowUpward : ArrowDownward;

  return (
    <Panel sx={{ p: 2 }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography fontSize="1.75rem" fontWeight={600} lineHeight={1.4}>
        {value}
      </Typography>
      {change === null ? (
        <Typography variant="body2" color="text.secondary">
          {note}
        </Typography>
      ) : (
        <Box display="flex" alignItems="center" gap={0.5}>
          <Arrow
            color={isUp ? "success" : "error"}
            sx={{ fontSize: 16 }}
            titleAccess={isUp ? "Up" : "Down"}
          />
          <Typography variant="body2" color="text.secondary">
            <Box
              component="span"
              fontWeight={600}
              color={isUp ? "success.main" : "error.main"}
            >
              {formatPercent(Math.abs(change))}
            </Box>{" "}
            vs {versus}
          </Typography>
        </Box>
      )}
    </Panel>
  );
};

/* Tiles next to each other, as many as fit */
export const StatRow = ({ children }) => (
  <Box
    display="grid"
    gridTemplateColumns="repeat(auto-fit, minmax(210px, 1fr))"
    gap={2}
    mb={2}
  >
    {children}
  </Box>
);

export default StatTile;
