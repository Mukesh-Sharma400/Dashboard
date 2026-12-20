import { Paper, Typography } from "@mui/material";

const ChartTooltip = ({ value, label }) => (
  <Paper elevation={4} sx={{ px: 1.5, py: 1, whiteSpace: "nowrap" }}>
    <Typography fontWeight={600}>{value}</Typography>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
  </Paper>
);

export default ChartTooltip;
