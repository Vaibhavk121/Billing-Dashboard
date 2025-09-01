import { LineChart } from "@mui/x-charts";
import Visitorcard from "../Visitorcard";
import ConversionCard from "../ConversionCard";

const Traffic = () => {
  return (
    <div className="w-[592px] h-[533px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold">Traffic</h1>
        <p className="text-[#6B7280] right-0.5">More {"->"}</p>
      </div>

      <div className="flex flex-row justify-between mb-5">
        <div className="w-1/2 shadow-2xl rounded-xl">
          <Visitorcard />
        </div>
        <div className="w-1/2 shadow-2xl rounded-xl">
          <ConversionCard />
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
