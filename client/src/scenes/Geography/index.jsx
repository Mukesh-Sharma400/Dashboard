import { useMemo } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { ResponsiveChoropleth } from "@nivo/geo";
import BarList from "components/BarList";
import ChartPanel from "components/ChartPanel";
import ChartTooltip from "components/ChartTooltip";
import Page from "components/Page";
import QueryStatus from "components/QueryStatus";
import { formatCountry, formatNumber } from "format";
import { useGetGeographyQuery } from "state/api";
import { geoData } from "state/geoData";
import { chartTheme } from "theme";

const COLUMNS = [
  { label: "Country", value: ({ code }) => formatCountry(code) },
  { label: "Customers", value: ({ value }) => value, isNumber: true },
];

// Antarctica only takes up room.
const FEATURES = geoData.features.filter(({ id }) => id !== "ATA");
const MAP_HEIGHT = 460;

const Map = ({ countries }) => {
  const theme = useTheme();
  const { chart, background } = theme.palette;
  // Each colour covers the same number of whole customers.
  const step = Math.ceil(((countries[0]?.value ?? 0) + 1) / chart.scale.length);
  const codes = useMemo(
    () => Object.fromEntries(countries.map(({ id, code }) => [id, code])),
    [countries]
  );

  return (
    // The map keeps its size, and scrolls sideways where it doesn't fit.
    <Box height="100%" sx={{ overflowX: "auto" }} tabIndex={0}>
      <Box width={760} height="100%" mx="auto" position="relative">
        <ResponsiveChoropleth
          data={countries}
          features={FEATURES}
          theme={chartTheme(theme)}
          colors={chart.scale}
          domain={[0, step * chart.scale.length]}
          unknownColor={chart.empty}
          valueFormat={formatNumber}
          projectionScale={122}
          projectionTranslation={[0.5, 0.6]}
          borderWidth={0.5}
          borderColor={background.paper}
          tooltip={({ feature }) => (
            <ChartTooltip
              value={formatNumber(feature.value ?? 0)}
              label={
                codes[feature.id]
                  ? formatCountry(codes[feature.id])
                  : feature.properties.name
              }
            />
          )}
        />
        <Box position="absolute" left={0} bottom={8} display="grid" gap={0.5}>
          {chart.scale.map((color, i) => {
            const from = Math.max(1, i * step);
            const to = (i + 1) * step - 1;
            if (to < from) return null;
            return (
              <Box key={color} display="flex" alignItems="center" gap={1}>
                <Box width={14} height={14} bgcolor={color} />
                <Typography variant="body2" color="text.secondary">
                  {from === to ? from : `${from} to ${to}`}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

const Geography = () => {
  const query = useGetGeographyQuery();
  const { data } = query;

  return (
    <Page title="Geography" subtitle="Where customers live">
      {data ? (
        <Box
          display="grid"
          gap={2}
          gridTemplateColumns={{
            xs: "minmax(0, 1fr)",
            lg: "minmax(0, 3fr) minmax(0, 1fr)",
          }}
        >
          <ChartPanel
            title="Customers per country"
            subtitle={`${data.length} countries`}
            fileName="customers-per-country"
            columns={COLUMNS}
            rows={data}
            rowKey="id"
            height={MAP_HEIGHT}
          >
            <Map countries={data} />
          </ChartPanel>
          <ChartPanel
            title="Most customers"
            subtitle="Top 8 countries"
            fileName="customers-per-country"
            columns={COLUMNS}
            rows={data}
            rowKey="id"
            height={MAP_HEIGHT}
          >
            <BarList
              items={data.slice(0, 8).map(({ code, value }) => ({
                label: formatCountry(code),
                value,
              }))}
              format={formatNumber}
            />
          </ChartPanel>
        </Box>
      ) : (
        <QueryStatus query={query} />
      )}
    </Page>
  );
};

export default Geography;
