const palettes = {
  light: {
    primary: { main: "#3346B0", contrastText: "#FFFFFF" },
    background: { default: "#F4F5FA", paper: "#FFFFFF" },
    text: { primary: "#171C3A", secondary: "#5A6080" },
    divider: "#E0E3EE",
    success: { main: "#006C10" },
    error: { main: "#B3261E" },
    // Colours for marks in charts, from least to most on the map.
    chart: {
      mark: "#3D52C4",
      empty: "#E4E7F1",
      scale: ["#C3CBF2", "#93A1E6", "#6478D8", "#3D52C4", "#26378F"],
    },
  },
  dark: {
    primary: { main: "#FFD166", contrastText: "#1A2040" },
    background: { default: "#10142E", paper: "#1A2040" },
    text: { primary: "#EDEFF9", secondary: "#A7ADCB" },
    divider: "#2E3663",
    success: { main: "#5FD07A" },
    error: { main: "#FF9A8F" },
    chart: {
      mark: "#C89312",
      empty: "#2B3258",
      scale: ["#5C4A1C", "#85671C", "#B0861B", "#DBAB34", "#FFD980"],
    },
  },
};

export const themeSettings = (mode) => ({
  palette: { mode, ...palettes[mode] },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontSize: "1.625rem", fontWeight: 700, letterSpacing: "-0.015em" },
    h2: { fontSize: "1rem", fontWeight: 600 },
    body1: { fontSize: "0.9375rem" },
    body2: { fontSize: "0.8125rem" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 0,
          fontSize: "0.875rem",
          fontVariantNumeric: "tabular-nums",
        },
        columnHeaderTitle: { fontWeight: 600 },
        toolbarContainer: { padding: "12px 12px 8px", gap: 4 },
      },
    },
  },
});

/* Nivo's axes and text, in the colours of the theme */
export const chartTheme = ({ palette, typography }) => ({
  text: {
    fontFamily: typography.fontFamily,
    fontSize: 12,
    fill: palette.text.secondary,
  },
  axis: {
    ticks: {
      line: { stroke: "transparent" },
      text: { fill: palette.text.secondary },
    },
  },
  grid: { line: { stroke: palette.divider, strokeWidth: 1 } },
  crosshair: {
    line: {
      stroke: palette.text.secondary,
      strokeWidth: 1,
      strokeOpacity: 1,
      strokeDasharray: "none",
    },
  },
});
