import { Box, Typography } from "@mui/material";

/* Ranked bars with their names and values. items: [{ label, value }] */
const BarList = ({ items, format }) => {
  const max = Math.max(...items.map(({ value }) => value));
  return (
    <Box component="ul" display="grid" gap={2} m={0} p={0}>
      {items.map(({ label, value }) => (
        <Box component="li" key={label} sx={{ listStyle: "none" }}>
          <Box display="flex" justifyContent="space-between" gap={2} mb={0.75}>
            <Typography>{label}</Typography>
            <Typography
              fontWeight={600}
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {format(value)}
            </Typography>
          </Box>
          <Box
            height={10}
            width={`${(value / max) * 100}%`}
            borderRadius="0 4px 4px 0"
            sx={{ bgcolor: "chart.mark" }}
          />
        </Box>
      ))}
    </Box>
  );
};

export default BarList;
