
import StatCard from './StatCard';

const statData = [
  { title: "Total Reviews", value: "64,515" },
  { title: "Total Staff", value: "60" },
  { title: "Active Staff", value: "30,159" },
];

const StatsBar = () => (
  <div className=" py-3 bg-gray-50 border-b border-gray-100">
    <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-5 mx-4">
      {/* Stat cards - responsive: column on mobile, row on tablet+ */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 flex-1">
        {statData.map(card =>
          <StatCard key={card.title} title={card.title} value={card.value} />
        )}
      </div>
      {/* Button - always at end of row on desktop/tablet, below stats on mobile */}
      <div className="mt-2 lg:mt-0 flex lg:justify-end">
        <button className=" bg-[#5D1130] hover:bg-[#751b40] text-white font-semibold px-6 py-2 rounded-lg shadow transition-all w-full lg:w-auto">
          Add Ques & Composite
        </button>
      </div>
    </div>
  </div>
);

export default StatsBar;