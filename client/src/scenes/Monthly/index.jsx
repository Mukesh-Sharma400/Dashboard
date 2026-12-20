import { useState } from "react";
import ChartPanel from "components/ChartPanel";
import MetricToggle from "components/MetricToggle";
import MonthChart from "components/MonthChart";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import { METRICS } from "format";
import { monthColumns } from "salesColumns";
import { useGetSalesQuery } from "state/api";

const Monthly = () => {
  const query = useGetSalesQuery();
  const { data } = query;
  const [metric, setMetric] = useState("totalSales");

  return (
    <Page
      title="Monthly sales"
      subtitle="Compare the months of the year"
      actions={<MetricToggle value={metric} onChange={setMetric} />}
    >
      {data ? (
        <ChartPanel
          title={`${METRICS[metric].label} per month`}
          subtitle={String(data.year)}
          fileName={`monthly-sales-${data.year}`}
          columns={monthColumns}
          rows={data.monthly}
          rowKey="month"
          height="max(340px, calc(100vh - 270px))"
        >
          <MonthChart rows={data.monthly} metric={metric} />
        </ChartPanel>
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Monthly;
