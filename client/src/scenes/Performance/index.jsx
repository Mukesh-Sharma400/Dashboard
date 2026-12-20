import { useState } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { transactionColumns } from "columns";
import DataTable from "components/DataTable";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import StatTile, { StatRow } from "components/StatTile";
import { formatCents, formatMoney, formatNumber } from "format";
import { useGetAffiliatesQuery, useGetPerformanceQuery } from "state/api";

const AffiliateSales = ({ id }) => {
  const query = useGetPerformanceQuery(id);
  const sales = query.currentData;
  const total = sales?.reduce((sum, { cost }) => sum + cost, 0);

  return (
    <>
      {sales && (
        <StatRow>
          <StatTile label="Sales made" value={formatNumber(sales.length)} />
          <StatTile label="Total value" value={formatMoney(total)} />
          <StatTile
            label="Average sale"
            value={
              sales.length ? formatCents(total / sales.length) : "None yet"
            }
          />
        </StatRow>
      )}
      <DataTable query={query} rows={sales} columns={transactionColumns} />
    </>
  );
};

const Performance = () => {
  const query = useGetAffiliatesQuery();
  const { data } = query;
  const [chosen, setChosen] = useState(null);
  const affiliate = chosen ?? data?.[0];

  return (
    <Page
      title="Performance"
      subtitle="Sales made by each affiliate"
      actions={
        affiliate && (
          <Autocomplete
            disableClearable
            size="small"
            options={data}
            value={affiliate}
            onChange={(event, option) => setChosen(option)}
            getOptionLabel={({ name }) => name}
            isOptionEqualToValue={(a, b) => a._id === b._id}
            renderOption={(props, { _id, name, occupation }) => (
              <li {...props} key={_id}>
                {name}, {occupation}
              </li>
            )}
            renderInput={(params) => (
              <TextField {...params} label="Affiliate" />
            )}
            sx={{ width: 260 }}
          />
        )
      }
    >
      {affiliate ? (
        <AffiliateSales id={affiliate._id} />
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Performance;
