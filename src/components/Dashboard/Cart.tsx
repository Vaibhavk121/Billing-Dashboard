import { PieChart } from "@mui/x-charts"

const data = [
  { label: 'Group A', value: 400 },
  { label: 'Group B', value: 300 },
  { label: 'Group C', value: 300 },
  { label: 'Group D', value: 200 },
];

const Cart = () => {
  return (
    <div className="w-[280px] h-[420px] bg-white rounded-lg shadow-black-500 m-5 p-5">
        <div className="flex flex-row justify-between pb-10">
            <h1 className="text-xl font-bold">Cart</h1>
            <p className="text-gray-600">i</p>
        </div>
        <PieChart
        series={[
          {
            paddingAngle: 5,
            innerRadius: 60,
            outerRadius: 80,
            data: data,
          },
        ]}
        width={200}
        height={200}
        hideLegend
      />
      <div className="flex flex-row text-black font-bold justify-between">
        <p >Abandoned Cart </p>
        <p className="right-0.5">720</p>
      </div>
      <div className="flex flex-row text-[#8E95A9] font-bold justify-between">
        <p >Abandoned Revenue </p>
        <p className="right-0.5">$5,900</p>
      </div>
    </div>
  )
}

export default Cart
