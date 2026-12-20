import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { METRICS } from "format";

const MetricToggle = ({ value, onChange }) => (
  <ToggleButtonGroup
    exclusive
    size="small"
    aria-label="What to show"
    value={value}
    onChange={(event, metric) => metric && onChange(metric)}
  >
    {Object.entries(METRICS).map(([metric, { label }]) => (
      <ToggleButton key={metric} value={metric} sx={{ px: 2 }}>
        {label}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default MetricToggle;
