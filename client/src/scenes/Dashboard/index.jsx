import { Box, Button, Link, Typography } from "@mui/material";
import { DownloadOutlined } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import CategoryPanel from "components/CategoryPanel";
import ChartPanel from "components/ChartPanel";
import MonthChart from "components/MonthChart";
import Page from "components/Page";
import Panel from "components/Panel";
import QueryStatus from "components/QueryStatus";
import SimpleTable from "components/SimpleTable";
import StatTile, { StatRow } from "components/StatTile";
import { downloadCsv } from "csv";
import {
  formatCents,
  formatDateTime,
  formatDay,
  formatMoney,
  formatMonth,
  formatNumber,
} from "format";
import { monthColumns } from "salesColumns";
import { useGetDashboardQuery } from "state/api";

const TRANSACTION_COLUMNS = [
  { label: "Customer", value: ({ customer }) => customer },
  {
    label: "Date",
    value: ({ createdAt }) => createdAt,
    format: formatDateTime,
  },
  {
    label: "Products",
    value: ({ productCount }) => productCount,
    isNumber: true,
  },
  {
    label: "Total",
    value: ({ cost }) => cost,
    format: formatCents,
    isNumber: true,
  },
];

const Dashboard = () => {
  const query = useGetDashboardQuery();
  const { data } = query;
  const subtitle = "How the store is doing";

  if (!data) {
    return (
      <Page title="Dashboard" subtitle={subtitle}>
        <QueryStatus query={query} />
      </Page>
    );
  }

  const { year, totals, customerCount, days, months, monthly } = data;
  const day = days.at(-1);
  const month = months.at(-1);
  const earlierDay = days.at(-2);
  const earlierMonth = months.at(-2);

  return (
    <Page
      title="Dashboard"
      subtitle={subtitle}
      actions={
        <Button
          variant="contained"
          startIcon={<DownloadOutlined />}
          onClick={() =>
            downloadCsv(`sales-report-${year}`, monthColumns, monthly)
          }
        >
          Download report
        </Button>
      }
    >
      <StatRow>
        <StatTile
          label={`Sales on ${formatDay(day.date)}`}
          value={formatMoney(day.totalSales)}
          current={day.totalSales}
          previous={earlierDay?.totalSales}
          versus={earlierDay && formatDay(earlierDay.date)}
        />
        <StatTile
          label={`Sales in ${formatMonth(month.month)}`}
          value={formatMoney(month.totalSales)}
          current={month.totalSales}
          previous={earlierMonth?.totalSales}
          versus={earlierMonth && formatMonth(earlierMonth.month)}
        />
        <StatTile
          label={`Sales in ${year}`}
          value={formatMoney(totals.totalSales)}
          note={`${formatNumber(totals.totalUnits)} units sold`}
        />
        <StatTile
          label="Customers"
          value={formatNumber(customerCount)}
          note="With an account"
        />
      </StatRow>

      <Box
        display="grid"
        gap={2}
        gridTemplateColumns={{
          xs: "minmax(0, 1fr)",
          lg: "minmax(0, 2fr) minmax(0, 1fr)",
        }}
        mb={2}
      >
        <ChartPanel
          title="Sales per month"
          subtitle={`US dollars, ${year}`}
          fileName={`monthly-sales-${year}`}
          columns={monthColumns}
          rows={monthly}
          rowKey="month"
          height={280}
        >
          <MonthChart rows={monthly} metric="totalSales" />
        </ChartPanel>
        <CategoryPanel categories={data.categories} year={year} height={280} />
      </Box>

      <Panel sx={{ p: 2 }}>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="h2">Latest transactions</Typography>
          <Link component={RouterLink} to="/transactions">
            See all
          </Link>
        </Box>
        <SimpleTable
          columns={TRANSACTION_COLUMNS}
          rows={data.transactions}
          rowKey="_id"
        />
      </Panel>
    </Page>
  );
};

export default Dashboard;
