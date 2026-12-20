import { useMediaQuery, useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { formatMonth, formatShortMonth, METRICS } from "format";
import { chartTheme } from "theme";
import ChartTooltip from "./ChartTooltip";

/* One metric per month. rows: [{ month: "2021-01", [metric]: 5 }] */
const MonthChart = ({ rows, metric }) => {
  const theme = useTheme();
  const isNarrow = useMediaQuery(theme.breakpoints.down("sm"));
  const { label, format, formatTick } = METRICS[metric];

  return (
    <ResponsiveBar
      data={rows}
      keys={[metric]}
      indexBy="month"
      theme={chartTheme(theme)}
      colors={[theme.palette.chart.mark]}
      margin={{ top: 12, right: 8, bottom: 32, left: 52 }}
      padding={0.5}
      borderRadius={4}
      enableLabel={false}
      axisBottom={{
        // One letter per month is all that fits on a phone.
        format: (month) => formatShortMonth(month).slice(0, isNarrow ? 1 : 3),
        tickSize: 0,
        tickPadding: 12,
      }}
      axisLeft={{
        format: formatTick,
        tickValues: 5,
        tickSize: 0,
        tickPadding: 8,
      }}
      gridYValues={5}
      tooltip={({ value, indexValue }) => (
        <ChartTooltip value={format(value)} label={formatMonth(indexValue)} />
      )}
      isFocusable
      ariaLabel={`${label} per month`}
      barAriaLabel={({ value, indexValue }) =>
        `${formatMonth(indexValue)}: ${format(value)}`
      }
      animate={false}
    />
  );
};

export default MonthChart;
