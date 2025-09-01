import ConversionCard from "../components/ConversionCard";
import Dashboardcard from "../components/Dashboard/Dashboardcard";
import Cart from "../components/Dashboard/Cart";
import Revenue from "../components/Dashboard/Revenue";
import Traffic from "../components/Dashboard/Traffic"
import Date from "../components/Date";
import Ordercard from "../components/Ordercard";
import Revenuecard from "../components/Revenuecard";
import Visitorcard from "../components/Visitorcard";
import BestSeller from "../components/Dashboard/BestSeller";
import Sales from "../components/Dashboard/Sales";
import LatestOrder from "../components/Dashboard/LatestOrder";

const Dashboard = () => {
  return (
    <div className="flex absolute h-screen w-9/10 right-0 pb-20 bg-[#F8F8F8]">
      <div className="flex flex-col w-full p-5 ">
        <h1 className="text-2xl font-bold ">Dashboard</h1>
        <div className="absolute top-10 right-10">
          <Date />
        </div>

        <div className="flex flex-wrap pt-5 justify-evenly bg-[#F8F8F8]">
          <Revenuecard />
          <Ordercard />
          <Visitorcard />
          <ConversionCard />
        </div>

        <div className="flex flex-row justify-evenly bg-[#F8F8F8]">
          <Dashboardcard />
          <Cart />
        </div>

        <div className="flex flex-row justify-evenly bg-[#F8F8F8]">
          <Revenue />
          <Traffic />
        </div>

        <div className="flex flex-row justify-evenly bg-[#F8F8F8]">
          <BestSeller />
          <Sales />
        </div>

        <div className="flex flex-row justify-evenly bg-[#F8F8F8]">
          <LatestOrder />
        </div>

        <p className="text-center text-gray-500 bg-[#F8F8F8]">
          eCommerce Platform @ 2020. All right reserved
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
