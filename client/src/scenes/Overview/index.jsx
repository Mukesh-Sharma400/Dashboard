import { useMemo, useState } from "react";
import ChartPanel from "components/ChartPanel";
import LineChart from "components/LineChart";
import MetricToggle from "components/MetricToggle";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import { METRICS } from "format";
import { dayColumns } from "salesColumns";
import { useGetSalesQuery } from "state/api";

const Overview = () => {
  const query = useGetSalesQuery();
  const { data } = query;
  const [metric, setMetric] = useState("totalSales");

  // Every day with the total of the year so far.
  const rows = useMemo(() => {
    const sum = { totalSales: 0, totalUnits: 0 };
    return (data?.daily ?? []).map(({ date, totalSales, totalUnits }) => {
      sum.totalSales += totalSales;
      sum.totalUnits += totalUnits;
      return { date, ...sum };
    });
  }, [data]);

  return (
    <Page
      title="Overview"
      subtitle="How sales added up over the year"
      actions={<MetricToggle value={metric} onChange={setMetric} />}
    >
      {data ? (
        <ChartPanel
          title={`${METRICS[metric].label} so far`}
          subtitle={`Running total, ${data.year}`}
          fileName={`running-total-${data.year}`}
          columns={dayColumns}
          rows={rows}
          rowKey="date"
          height="max(340px, calc(100vh - 270px))"
        >
          <LineChart rows={rows} metric={metric} />
        </ChartPanel>
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Overview;
