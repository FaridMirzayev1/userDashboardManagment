import Box from "@mui/material/Box";
import { BarChart } from "@mui/x-charts/BarChart";

export default function BarAnimation() {
  return (
    <Box sx={{ width: "100%" }}>
      <BarChart
        height={300}
        series={series.slice(0, 2).map((s) => ({ ...s }))}
        margin={{ left: 0 }}
      />
    </Box>
  );
}

const highlightScope = {
  highlight: "series",
  fade: "global",
};

const series = [
  {
    label: "Active",
    data: [2423, 2210, 764],
  },
  {
    label: "Inactive",
    data: [2362, 2254, 1962],
  },
].map((s) => ({ ...s, highlightScope }));
