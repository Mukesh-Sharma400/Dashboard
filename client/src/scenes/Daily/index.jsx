import { useMemo, useState } from "react";
import {
  Box,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import ChartPanel from "components/ChartPanel";
import LineChart from "components/LineChart";
import MetricToggle from "components/MetricToggle";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import StatTile, { StatRow } from "components/StatTile";
import { formatFullDay, formatMoney, formatNumber, METRICS } from "format";
import { dayColumns } from "salesColumns";
import { useGetSalesQuery } from "state/api";

const PRESETS = [
  { label: "Last 30 days", days: 30 },
  { label: "Last 90 days", days: 90 },
  { label: "All year", days: Infinity },
];

const DailySales = ({ daily }) => {
  const first = daily[0].date;
  const last = daily.at(-1).date;
  const startOf = (days) => daily.at(-Math.min(days, daily.length)).date;

  const [metric, setMetric] = useState("totalSales");
  const [range, setRange] = useState({ from: startOf(30), to: last });
  const { from, to } = range;

  const rows = useMemo(
    () => daily.filter(({ date }) => date >= from && date <= to),
    [daily, from, to]
  );
  const preset = PRESETS.find(
    ({ days }) => from === startOf(days) && to === last
  );
  const sum = (key) => rows.reduce((total, row) => total + row[key], 0);
  const best = rows.reduce(
    (top, row) => (top && top.totalSales >= row.totalSales ? top : row),
    null
  );

  const dateField = (label, key) => (
    <TextField
      type="date"
      size="small"
      label={label}
      value={range[key]}
      onChange={(event) =>
        event.target.value && setRange({ ...range, [key]: event.target.value })
      }
      InputLabelProps={{ shrink: true }}
      inputProps={{ min: first, max: last }}
    />
  );

  return (
    <>
      <Box display="flex" flexWrap="wrap" gap={1.5} mb={2}>
        <ToggleButtonGroup
          exclusive
          size="small"
          aria-label="Date range"
          value={preset?.days ?? null}
          onChange={(event, days) =>
            days && setRange({ from: startOf(days), to: last })
          }
        >
          {PRESETS.map(({ label, days }) => (
            <ToggleButton key={label} value={days}>
              {label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        {dateField("From", "from")}
        {dateField("To", "to")}
        <Box ml={{ md: "auto" }}>
          <MetricToggle value={metric} onChange={setMetric} />
        </Box>
      </Box>

      {rows.length ? (
        <>
          <StatRow>
            <StatTile
              label="Sales"
              value={formatMoney(sum("totalSales"))}
              note={`${formatMoney(
                sum("totalSales") / rows.length
              )} a day on average`}
            />
            <StatTile
              label="Units sold"
              value={formatNumber(sum("totalUnits"))}
              note={`${formatNumber(
                Math.round(sum("totalUnits") / rows.length)
              )} a day on average`}
            />
            <StatTile
              label="Best day"
              value={formatMoney(best.totalSales)}
              note={formatFullDay(best.date)}
            />
          </StatRow>
          <ChartPanel
            title={`${METRICS[metric].label} per day`}
            subtitle={`${formatFullDay(rows[0].date)} to ${formatFullDay(
              rows.at(-1).date
            )}`}
            fileName={`daily-sales-${from}-to-${to}`}
            columns={dayColumns}
            rows={rows}
            rowKey="date"
          >
            <LineChart rows={rows} metric={metric} />
          </ChartPanel>
        </>
      ) : (
        <Typography py={6} textAlign="center">
          There are no sales between these dates. Pick an earlier start or a
          later end.
        </Typography>
      )}
    </>
  );
};

const Daily = () => {
  const query = useGetSalesQuery();
  return (
    <Page title="Daily sales" subtitle="Sales for each day in a period">
      {query.data ? (
        <DailySales daily={query.data.daily} />
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Daily;
