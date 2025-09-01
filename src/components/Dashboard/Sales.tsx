import ConversionCard from "../ConversionCard";
import Visitorcard from "../Visitorcard";

const Sales = () => {

     

  return (
    <div className="w-[592px] h-[366px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold">Sales Forecast</h1>
        <p className="text-[#6B7280] right-0.5">More {"->"}</p>
      </div>

    <div className="flex flex-row justify-between mb-3">
      <div className="w-1/2 shadow-2xl rounded-xl">
        <Visitorcard />
      </div>
      <div className="w-1/2 shadow-2xl rounded-xl">
        <ConversionCard />
      </div>
    </div>
    <div className="flex flex-row justify-between mb-5">
      <div className="w-1/2 shadow-2xl rounded-xl">
        <Visitorcard />
      </div>
      <div className="w-1/2 shadow-2xl rounded-xl">
        <ConversionCard />
      </div>
    </div>
    </div>
  );
};

export default Sales;
