import { LineChart } from "@mui/x-charts";

const Traffic = () => {
  return (
    <div className="w-[592px] h-[533px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold">Traffic</h1>
        <p className="text-[#6B7280] right-0.5">More {"->"}</p>
      </div>

      <div className="flex flex-row justify-between mb-5">
        <div className="bg-white rounded-lg shadow-md p-4 w-64">
          <div className="flex justify-between items-start">
            <span className="text-gray-500 text-sm font-medium">
              Store Visits
            </span>
            <span className="text-green-500 text-sm font-semibold">+ 22%</span>
          </div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">8950</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 w-64">
          <div className="flex justify-between items-start">
            <span className="text-gray-500 text-sm font-medium">
              Visitors
            </span>
            <span className="text-[#FF8901] text-sm font-semibold">- 24%</span>
          </div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">1520</div>
        </div>
      </div>
      <LineChart
        xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
        series={[
          {
            data: [2, 5.5, 2, 8.5, 1.5, 5],
          },
        ]}
        height={300}
      />
    </div>
  );
};

export default Traffic;
