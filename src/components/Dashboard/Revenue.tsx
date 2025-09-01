import { PieChart } from "@mui/x-charts";

const Revenue = () => {
  const data = [
    { label: "Group A", value: 400 },
    { label: "Group B", value: 300 },
    { label: "Group C", value: 300 },
    { label: "Group D", value: 200 },
  ];

  const stats = [
    {
      label: "Desktop",
      value: "$830.03",
      percent: "64.2%",
      color: "bg-orange-500",
    },
    {
      label: "Mobile",
      value: "$755.75",
      percent: "48.6%",
      color: "bg-cyan-400",
    },
    {
      label: "Tablet",
      value: "$550.81",
      percent: "15.3%",
      color: "bg-blue-500",
    },
    {
      label: "Unknown",
      value: "$150.84",
      percent: "8.6%",
      color: "bg-red-500",
    },
  ];
  return (
    <div className="w-[592px] h-[533px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between pb-20">
        <h1 className="text-xl font-bold">Revenue by device</h1>
        <p className="text-gray-600">More {"->"}</p>
      </div>
      <PieChart
      className="flex justify-center items-center mb-20"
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
      <div className="flex items-start justify-between max-w-md bottom-0 p-4 bg-white  text-gray-700">
        <div className="space-y-3">
          {stats.slice(0, 2).map((item) => (
            <div key={item.label} className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="font-medium text-gray-900">{item.label}</span>
              <span className="ml-auto font-semibold text-gray-900">
                {item.value}
              </span>
              <span className="text-gray-400">{item.percent}</span>
            </div>
          ))}
        </div>
        
        <div className="space-y-3">
          {stats.slice(2).map((item) => (
            <div key={item.label} className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="font-medium text-gray-900">{item.label}</span>
              <span className="ml-auto font-semibold text-gray-900">
                {item.value}
              </span>
              <span className="text-gray-400">{item.percent}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Revenue;
