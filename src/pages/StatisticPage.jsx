import { useState, useEffect } from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";
import { getUserRoleStats } from "./charts/webUsageStats";
import BarsChart from "./charts/BarsChart";

export default function StatisticPage() {
  const [userRole, setUserRole] = useState([]);

  useEffect(() => {
    getUserRoleStats().then((data) => setUserRole(data.UserRole));
  }, []);

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        gap: 3,
        userSelect: "none",
      }}>
      <Box>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Statistics
        </Typography>
      </Box>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Paper
          elevation={0}
          variant="outlined"
          sx={{ flex: 1, p: 3, borderRadius: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Desktop OS Distribution
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Share of desktop users by operating system.
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 280,
            }}>
            <PieChart
              series={[
                {
                  data: userRole,
                  highlightScope: { fade: "global", highlight: "item" },
                  faded: {
                    innerRadius: 30,
                    additionalRadius: -30,
                    color: "gray",
                  },
                },
              ]}
              height={260}
              width={260}
            />
          </Box>
        </Paper>

        <Paper
          elevation={0}
          variant="outlined"
          sx={{ flex: 1.2, p: 3, borderRadius: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Monthly Activity
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            A compact comparison of recent monthly values.
          </Typography>
          <BarsChart />
        </Paper>
      </Stack>
    </Box>
  );
}