import { useState } from "react";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import {
  DownloadOutlined,
  InsertChartOutlined,
  TableChartOutlined,
} from "@mui/icons-material";
import { downloadCsv } from "csv";
import Panel from "./Panel";
import SimpleTable from "./SimpleTable";

/* A chart that can also be read as a table and downloaded */
const ChartPanel = ({
  title,
  subtitle,
  fileName,
  columns,
  rows,
  rowKey,
  height = 360,
  children,
}) => {
  const [isTable, setIsTable] = useState(false);
  const viewLabel = isTable ? "Show as chart" : "Show as table";

  return (
    <Panel sx={{ p: 2, minWidth: 0 }}>
      <Box display="flex" alignItems="flex-start" mb={1.5}>
        <Box flex={1}>
          <Typography variant="h2">{title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>
        <Tooltip title={viewLabel}>
          <IconButton
            aria-label={viewLabel}
            onClick={() => setIsTable(!isTable)}
          >
            {isTable ? <InsertChartOutlined /> : <TableChartOutlined />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Download CSV">
          <IconButton
            aria-label="Download CSV"
            onClick={() => downloadCsv(fileName, columns, rows)}
          >
            <DownloadOutlined />
          </IconButton>
        </Tooltip>
      </Box>
      <Box height={height}>
        {isTable ? (
          <SimpleTable
            columns={columns}
            rows={rows}
            rowKey={rowKey}
            sx={{ height: "100%" }}
          />
        ) : (
          children
        )}
      </Box>
    </Panel>
  );
};

export default ChartPanel;
