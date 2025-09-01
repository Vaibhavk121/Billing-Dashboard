import ConversionCard from "../components/ConversionCard"
import Ordercard from "../components/Ordercard"
import Revenuecard from "../components/Revenuecard"
import Visitorcard from "../components/Visitorcard"
import Date from "../components/Date"
import Productdetail from "../components/Products/Productdetail"
import Revenue from "../components/Products/Revenue"
import LatestOrder from "../components/Dashboard/LatestOrder"

const Products = () => {
  return (
    <div className="flex absolute h-screen w-9/10 right-0 pb-20 bg-[#F8F8F8]">
      <div className="flex flex-col w-full p-5 ">
        <div className="flex flex-row mt-5"><h1 className="text-[#FF8901] text-2xl font-bold ">Products</h1>
        <h1 className="text-2xl font-bold "> / Basket with handles</h1></div>
        <div className="absolute top-10 right-10">
          <Date />
        </div>

        <div className="flex flex-wrap pt-5 justify-evenly bg-[#F8F8F8]">
          <Revenuecard />
          <Ordercard />
          <Visitorcard />
          <ConversionCard />
        </div>

        <div className="flex flex-row justify-between bg-[#F8F8F8] m-5 ">
          <Productdetail />
          <Revenue/>
        </div>
        <div className="flex justify-evenly w-full  bg-[#F8F8F8] p-0 m-0">
          <LatestOrder />
        </div>
        <p className="text-center text-gray-500 bg-[#F8F8F8]">eCommerce Platform @ 2020. All right reserved</p>
      </div>
    </div>
  )
}

export default Products
