import { LineChart } from "@mui/x-charts";

const ConversionCard = () => {
  return (
    <div className="flex flex-row w-[280px] h-[108px] bg-white rounded-lg shadow-black-500 m-5">
      <div className="flex flex-col p-4">
        <p className=" font-medium">Conversions</p>
        <p className="text-2xl font-bold">28%</p>
      </div>
      <div className="flex flex-col justify-center items-center">
        <p className="pl-10 pt-7 text-[#FFA000] ">+1.9%</p>
        <LineChart
          
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 1.5, 3.5],
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ConversionCard;
