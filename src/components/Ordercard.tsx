import { LineChart } from '@mui/x-charts'
const Ordercard = () => {
  return (
    <div className="flex flex-row w-[280px] h-[108px] bg-white rounded-lg shadow-black-500 m-5">
      <div className="flex flex-col p-4">
        <p className=" font-medium">Orders</p>
        <p className="text-2xl font-bold">920</p>
      </div>
      <div className="flex flex-col justify-center items-center">
        <p className="pl-10 pt-7 text-[#FF392B]">-25%</p>
        <LineChart
          xAxis={[{ data: [1, 2, 3] }]}
          series={[
            {
              data: [2, 5.5, 2],
            },
          ]}
        />
      </div>
    </div>
  )
}

export default Ordercard
