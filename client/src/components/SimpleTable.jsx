import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

/* columns: [{ label, value: (row) => ..., format, isNumber }] */
const SimpleTable = ({ columns, rows, rowKey, ...props }) => (
  <TableContainer tabIndex={0} {...props}>
    <Table size="small" stickyHeader>
      <TableHead>
        <TableRow>
          {columns.map(({ label, isNumber }) => (
            <TableCell
              key={label}
              align={isNumber ? "right" : "left"}
              sx={{ fontWeight: 600, bgcolor: "background.paper" }}
            >
              {label}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row[rowKey]}>
            {columns.map(({ label, value, format, isNumber }) => (
              <TableCell
                key={label}
                align={isNumber ? "right" : "left"}
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                {format ? format(value(row)) : value(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default SimpleTable;
