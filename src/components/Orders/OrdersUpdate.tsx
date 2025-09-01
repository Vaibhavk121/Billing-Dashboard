import { LineChart } from "@mui/x-charts";
const OrdersUpdate = () => {
  const dataset = [
  { x: 1, y: 2 },
  { x: 2, y: 5.5 },
  { x: 3, y: 2 },
  { x: 5, y: 8.5 },
  { x: 8, y: 1.5 },
  { x: 10, y: 5 },
];

  return (
    <div className="w-[1216px] h-[490px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">🍊Update Order</h2>
        <p className="text-gray-500">View Details {"->"}</p>
      </div>
      <LineChart
        dataset={dataset}
        xAxis={[{ dataKey: "x" }]}
        series={[{ dataKey: "y" }]}
        height={300}
        grid={{ vertical: true, horizontal: true }}
      />
    </div>
  );
};

export default OrdersUpdate;
