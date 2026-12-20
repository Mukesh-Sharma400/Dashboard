import { useMemo } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { formatDay, formatFullDay, METRICS } from "format";
import { chartTheme } from "theme";
import ChartTooltip from "./ChartTooltip";

/* One metric over time. rows: [{ date: "2021-01-31", [metric]: 5 }] */
const LineChart = ({ rows, metric }) => {
  const theme = useTheme();
  const isNarrow = useMediaQuery(theme.breakpoints.down("sm"));
  const { label, format, formatTick } = METRICS[metric];

  const data = useMemo(
    () => [
      { id: label, data: rows.map((row) => ({ x: row.date, y: row[metric] })) },
    ],
    [rows, metric, label]
  );

  return (
    <ResponsiveLine
      data={data}
      theme={chartTheme(theme)}
      colors={[theme.palette.chart.mark]}
      margin={{ top: 12, right: 20, bottom: 32, left: 52 }}
      xScale={{
        type: "time",
        format: "%Y-%m-%d",
        precision: "day",
        useUTC: true,
      }}
      yScale={{ type: "linear", min: 0, max: "auto", nice: true }}
      axisBottom={{
        format: formatDay,
        tickValues: isNarrow ? 3 : 8,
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
      enableGridX={false}
      enablePoints={false}
      lineWidth={2}
      enableArea
      areaOpacity={0.1}
      enableSlices="x"
      sliceTooltip={({ slice }) => (
        <ChartTooltip
          value={format(slice.points[0].data.y)}
          label={formatFullDay(slice.points[0].data.x)}
        />
      )}
      animate={false}
    />
  );
};

export default LineChart;
