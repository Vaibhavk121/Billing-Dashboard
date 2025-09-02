import { BarChart } from "@mui/x-charts";

const Dashboardcard = () => {
  
  const dataset = [
  { day: 20, value: 3500 },
  { day: 22, value: 7200 },
  { day: 24, value: 5000 },
  { day: 26, value: 5200 },
  { day: 28, value: 3900 },
  { day: 30, value: 4700 },
  { day: 2, value: 3200 },
  { day: 4, value: 6800,}, 
  { day: 6, value: 4200 },
  { day: 8, value: 2100 },
  { day: 10, value: 8500 },
  { day: 12, value: 5000 },
  { day: 14, value: 3800 },
  { day: 16, value: 4900 },
];

  return (
    <BarChart
      dataset={dataset}
      xAxis={[{ scaleType: "band", dataKey: "day" }]}
      series={[
        {
          dataKey: "value",
          color: "#FF4D4F",
        },
      ]}
      height={300}
      yAxis={[{ min: 0, max: 8500 }]}
      slotProps={{
        bar: {
          radius: 6, // rounded bars
        },
      }}
    />
  );
};

export default Dashboardcard;
