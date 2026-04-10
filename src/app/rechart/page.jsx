"use client";
import { InstalledAppContext } from "@/components/ContextApi/ContextApi";
import useData from "@/hooks/useData";
import React, { useContext } from "react";
import { Legend, Pie, PieChart, Tooltip } from "recharts";

const DashboardPage = () => {
    const {installedApp} = useContext(InstalledAppContext);
    const installedNumber = installedApp.length;

    const {apps} = useData();
    console.log(apps);
    const appsNumber = apps.length;
    const unsinstalledApps = appsNumber - installedNumber;
  const data = [
    { name: "Installed Apps", value: installedNumber, fill: "#0088FE" },
    { name: "Uninstalled Apps", value: unsinstalledApps, fill: "#00C49F" },
  ];
  return (
    <PieChart
      style={{
        width: "100%",
        maxWidth: "500px",
        margin: "20px auto",
        maxHeight: "80vh",
        aspectRatio: 1,
      }}
      responsive
    >
      <Pie
        data={data}
        innerRadius="80%"
        outerRadius="100%"
        // Corner radius is the rounded edge of each pie slice
        cornerRadius="50%"
        fill="#8884d8"
        // padding angle is the gap between each pie slice
        paddingAngle={5}
        dataKey="value"
        isAnimationActive={true}
      />
      <Legend></Legend>
      <Tooltip></Tooltip>
    </PieChart>
  );
};

export default DashboardPage;
