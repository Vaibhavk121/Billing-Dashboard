import { PieChart } from "@mui/x-charts"

import { Typography, Box } from "@mui/material";



const Cart = () => {
  const percentage=38
  return (
    <div className="w-[280px] h-[420px] bg-white rounded-lg shadow-black-500 m-5 p-5">
        <div className="flex flex-row justify-between pb-10">
            <h1 className="text-xl font-bold">Cart</h1>
            <p className="text-gray-600">i</p>
        </div>
        <Box position="relative" display="inline-flex">
      <PieChart
        series={[
          {
            data: [
              { id: 0, value: percentage, color: "url(#purpleGradient)" },
              { id: 1, value: 100 - percentage, color: "transparent" }, 
            ],
            innerRadius: 70,
            outerRadius: 80,
            cornerRadius: 10, 
          },
        ]}
        height={200}
        width={200}
        
      >
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="purpleGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7b2ff7" />
            <stop offset="100%" stopColor="#f107a3" />
          </linearGradient>
        </defs>
      </PieChart>

      {/* Center Percentage */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        sx={{ transform: "translate(-50%, -50%)" }}
      >
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          {percentage}%
        </Typography>
      </Box>
    </Box>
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
