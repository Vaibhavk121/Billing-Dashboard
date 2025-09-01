const BestSeller = () => {
  const products = [
    {
      name: "Deco accessory",
      price: "$21.19",
      sold: 409,
      profit: "$1822.87",
      image: "/table.svg", // Replace with actual image
    },
    {
      name: "Pottery Vase",
      price: "$14.18",
      sold: 396,
      profit: "$8545.25",
      image: "/table.svg",
    },
    {
      name: "Rose Holdback",
      price: "$18.15",
      sold: 243,
      profit: "$7287.01",
      image: "/table.svg",
    },
    {
      name: "Flowering Cactus",
      price: "$74.16",
      sold: 636,
      profit: "$9325.47",
      image: "/table.svg",
    },
  ];

  return (
    
<div className="w-[592px] h-[366px] bg-white rounded-lg shadow-black-500 m-5 p-5">
      <div className="flex flex-row justify-between">
        <h2 className="text-xl font-bold">Best Seller</h2>
        <p className="text-gray-600">More {"->"}</p>
      </div>
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full text-sm text-left text-gray-500">
          <thead className="text-gray-400 uppercase bg-gray-50 text-sm">
            <tr>
              <th scope="col" className="px-6 py-2 rounded-tl-lg">
                Product
              </th>
              <th scope="col" className="px-6 py-2">
                Price <span className="text-xs">▼</span>
              </th>
              <th scope="col" className="px-6 py-2">
                Sold <span className="text-xs">▼</span>
              </th>
              <th scope="col" className="px-6 py-2 rounded-tr-lg">
                Profit <span className="text-xs">▼</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {products.map((product, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-3 flex items-center space-x-4 whitespace-nowrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-gray-900">
                    {product.name}
                  </span>
                </td>
                <td className="px-6 py-3 font-medium text-gray-900">
                  {product.price}
                </td>
                <td className="px-6 py-3 font-medium text-gray-900">
                  {product.sold}
                </td>
                <td className="px-6 py-3 font-medium text-gray-900">
                  {product.profit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BestSeller;
