import {
  FolderIcon,
  CalendarIcon,
  LifebuoyIcon,
  CircleStackIcon,
} from "@heroicons/react/24/outline";

const Productdetail = () => {
  interface DetailRowProps {
    icon: React.ReactNode;
    label: string;
    value: string | number;
  }

  const DetailRow = ({ icon, label, value }: DetailRowProps) => (
    <div className="flex items-start space-x-3">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-gray-600">{label}</p>
        <p className="text-gray-900 font-medium">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="w-[384px] h-[510px] p-6 bg-white rounded-xl shadow-md text-center space-y-6">
      <img
        src="/clock.svg"
        alt="Analog Table Clock"
        className="w-[96px] h-[96px]  mx-auto rounded-full object-cover"
      />

      <div>
        <h2 className="text-lg font-semibold text-gray-900">Analog Table Clock</h2>
        <p className="text-sm text-gray-400">General</p>
      </div>

      <hr className="border-gray-200" />
      <div className="space-y-4 text-left text-sm text-gray-500">
        <DetailRow
          icon={<FolderIcon className="w-5 h-5 text-gray-400" />}
          label="In Stock"
          value="9,520"
        />
        <DetailRow
          icon={<CircleStackIcon className="w-5 h-5 text-gray-400" />}
          label="Colors"
          value="Black, White, Blue, Yellow"
        />
        <DetailRow
          icon={<CalendarIcon className="w-5 h-5 text-gray-400" />}
          label="Start Time"
          value="September 30, 2018"
        />
        <DetailRow
          icon={<LifebuoyIcon className="w-5 h-5 text-gray-400" />}
          label="Life Time Sells"
          value="40,02,030"
        />
      </div>
    </div>
  )
}

export default Productdetail
