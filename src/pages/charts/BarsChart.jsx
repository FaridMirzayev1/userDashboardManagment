import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { BarChart } from "@mui/x-charts/BarChart";
import { getUsers } from "../../api/userApi";
const roles = ["Admin", "Manager", "User"];

export default function BarAnimation() {
  const [series, setSeries] = useState([
    { label: "Active", data: [0, 0, 0] },
    { label: "Inactive", data: [0, 0, 0] },
  ]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const users = await getUsers();

        const activeData = [];
        const inactiveData = [];

        roles.forEach((role) => {
          activeData.push(
            users.filter(
              (user) => user.role === role && user.status === "Active",
            ).length,
          );

          inactiveData.push(
            users.filter(
              (user) => user.role === role && user.status === "Inactive",
            ).length,
          );
        });

        setSeries([
          { label: "Active", data: activeData },
          { label: "Inactive", data: inactiveData },
        ]);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    loadData();
  }, []);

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
