import { BarChart } from "@mui/x-charts";

const Dashboardcard = () => {
  return (
    <div className="w-[904px] h-[420px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className=" text-[#6B7280] right-0.5">Advanced Report {"->"} </p>
      </div>
      <BarChart
        xAxis={[{ data: ["group A", "group B", "group C"] }]}
        series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
        height={300}
      />
    </div>
  );
};

export default Dashboardcard;
