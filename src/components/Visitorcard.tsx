import { LineChart } from "@mui/x-charts"

const Visitorcard = () => {
  return (
    <div className="flex flex-row w-[280px] h-[108px] bg-white rounded-lg shadow-black-500 m-5">
      <div className="flex flex-col p-4">
        <p className=" font-medium">Visitors</p>
        <p className="text-2xl font-bold">15.5K</p>
      </div>
      <div className="flex flex-col justify-center items-center">
        <p className="pl-10 pt-7 text-[#279F51]">+49%</p>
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
  )
}

export default Visitorcard
