
import { LineChart } from '@mui/x-charts/LineChart';

const Sales = () => {
      

  return (
      

    <div className="w-[592px] h-[366px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold">Sales Forecast</h1>
        <p className="text-[#6B7280] right-0.5">More {"->"}</p>
      </div>

    <div className="flex flex-row justify-between mb-3">
      <div className="bg-white shadow-sm rounded-lg p-4 w-64 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">Revenue</p>
        <p className="text-2xl font-semibold text-blue-900">+24.2%</p>
      </div>
      <div className="w-[252px] h-[108px]">
        <LineChart
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 4, 6],
            },
          ]}
        />
      </div>
    </div>
      <div className="bg-white shadow-sm rounded-lg p-4 w-64 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">Revenue</p>
        <p className="text-2xl font-semibold text-blue-900">+24.2%</p>
      </div>
      <div className="w-[252px] h-[108px]">
        <LineChart
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 4, 6],
            },
          ]}
        />
      </div>
    </div>
    </div>
    <div className="flex flex-row justify-between mb-5">
      <div className="bg-white shadow-sm rounded-lg p-4 w-64 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">Revenue</p>
        <p className="text-2xl font-semibold text-blue-900">+24.2%</p>
      </div>
      <div className="w-[252px] h-[108px]">
        <LineChart
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 4, 6],
            },
          ]}
        />
      </div>
    </div>
      <div className="bg-white shadow-sm rounded-lg p-4 w-64 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">Revenue</p>
        <p className="text-2xl font-semibold text-blue-900">+24.2%</p>
      </div>
      <div className="w-[252px] h-[108px]">
        <LineChart
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 4, 6],
            },
          ]}
        />
      </div>
    </div>
    </div>
    </div>
  );
};

export default Sales;
