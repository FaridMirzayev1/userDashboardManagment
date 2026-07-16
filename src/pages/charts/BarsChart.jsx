import Box from "@mui/material/Box";
import { BarChart } from "@mui/x-charts/BarChart";
import userData from "../../../users.json";

const roles = ["Admin", "Manager", "User"];

const activeData = [];
const inactiveData = [];

roles.forEach((role) => {
  activeData.push(
    userData.users.filter(
      (user) => user.role === role && user.status === "Active"
    ).length
  );

  inactiveData.push(
    userData.users.filter(
      (user) => user.role === role && user.status === "Inactive"
    ).length
  );
});

const series = [
  {
    label: "Active",
    data: activeData,
  },
  {
    label: "Inactive",
    data: inactiveData,
  },
];

export default function BarAnimation() {
  return (
    <Box sx={{ width: "100%" }}>
      <BarChart
        height={300}
        xAxis={[
          {
            scaleType: "band",
            data: roles,
          },
        ]}
        series={series}
      />
    </Box>
  );
}