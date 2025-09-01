import {
  PencilIcon,
  TrashIcon,
  EllipsisVerticalIcon as DotsVerticalIcon,
} from "@heroicons/react/24/outline";

const LatestOrder = () => {
  const orders = [
    {
      name: "Analog Table Clock",
      qty: "x2",
      date: "Feb 5, 2020",
      revenue: "$253.82",
      profit: "$60.76",
      status: "Pending",
      image: "/table.svg",
    },
    {
      name: "Basket with handles",
      qty: "x3",
      date: "Sep 8, 2020",
      revenue: "$556.24",
      profit: "$66.41",
      status: "Shipping",
      image: "/table.svg",
    },
    {
      name: "Flower vase",
      qty: "x3",
      date: "Dec 21, 2020",
      revenue: "$115.26",
      profit: "$95.66",
      status: "Refund",
      image: "/table.svg",
    },
    {
      name: "Deco accessory",
      qty: "x2",
      date: "Aug 13, 2020",
      revenue: "$675.51",
      profit: "$84.80",
      status: "Completed",
      image: "/table.svg",
    },
    {
      name: "Pottery Vase",
      qty: "x2",
      date: "May 8, 2020",
      revenue: "$910.71",
      profit: "$46.52",
      status: "Shipping",
      image: "/table.svg",
    },
    {
      name: "Rose Holdback",
      qty: "x4",
      date: "Nov 15, 2020",
      revenue: "$897.90",
      profit: "$81.54",
      status: "Completed",
      image: "/table.svg",
    },
    {
      name: "Table Lamp",
      qty: "x4",
      date: "Sep 14, 2020",
      revenue: "$563.43",
      profit: "$17.46",
      status: "Pending",
      image: "/table.svg",
    },
    {
      name: "Wall Clock",
      qty: "x3",
      date: "May 15, 2020",
      revenue: "$883.96",
      profit: "$43.08",
      status: "Refund",
      image: "/table.svg",
    },
    {
      name: "Flowering Cactus",
      qty: "x2",
      date: "Sep 2, 2020",
      revenue: "$162.15",
      profit: "$86.65",
      status: "Completed",
      image: "/table.svg",
    },
    {
      name: "Shell Collection",
      qty: "x4",
      date: "Sep 20, 2020",
      revenue: "$378.34",
      profit: "$49.08",
      status: "Completed",
      image: "/table.svg",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Pending":
        return "text-yellow-500";
      case "Completed":
        return "text-green-500";
      case "Refund":
        return "text-orange-500";
      case "Shipping":
        return "text-blue-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="w-[1216px] h-[830px] bg-[#F8F8F8] rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h2 className="text-xl font-bold">Latest Orders</h2>
        <p className="text-gray-600">More {"->"}</p>
      </div>
    
    <div className="overflow-x-auto rounded-lg shadow-md">
      <table className="min-w-full text-sm text-left text-gray-600">
        <thead className="bg-gray-50 uppercase text-gray-400 text-sm">
          <tr>
            <th className="px-6 py-3 rounded-tl-lg">Products</th>
            <th className="px-6 py-3">QTY</th>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Revenue</th>
            <th className="px-6 py-3">Net Profit</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 rounded-tr-lg">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {orders.map((order, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-3 whitespace-nowrap flex items-center space-x-4">
                <img src={order.image} alt={order.name} className="w-10 h-10 rounded-full object-cover" />
                <span className="font-medium text-gray-900">{order.name}</span>
              </td>
              <td className="px-6 py-3">{order.qty}</td>
              <td className="px-6 py-3">{order.date}</td>
              <td className="px-6 py-3 font-medium">{order.revenue}</td>
              <td className="px-6 py-3 font-medium">{order.profit}</td>
              <td className="px-6 py-3">
                <span className={`font-semibold ${getStatusStyle(order.status)}`}>
                  {order.status}
                </span>
              </td>
              <td className="px-6 py-3 space-x-3 text-gray-400 flex items-center">
                <PencilIcon className="w-5 h-5 hover:text-blue-500 cursor-pointer" />
                <TrashIcon className="w-5 h-5 hover:text-red-500 cursor-pointer" />
                <DotsVerticalIcon className="w-5 h-5 hover:text-gray-600 cursor-pointer" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default LatestOrder;
