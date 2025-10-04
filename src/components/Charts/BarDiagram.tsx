import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// Generic, reusable data type
export interface ChartDataItem {
  name: string;  // e.g., "Jan", "Week 1", "Staff A"
  value: number; // The score or count
}

// Props interface for a dynamic chart
interface DynamicBarChartProps {
  data: ChartDataItem[];
  title?: string;
  summaryValue?: string; // e.g., "YTD - 8.50"
  timeLabel?: string;    // e.g., "2023"
  barColor?: string;     // Optional color for the bars
}

// Tooltip props type
type TooltipProps = {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
};

// Robust custom tooltip
const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-lg rounded-lg px-3 py-2 border border-pink-200">
        <div className="text-xs text-gray-500">{label}</div>
        <div className="font-bold text-[#5D1130]">{payload[0].value.toFixed(2)}</div>
      </div>
    );
  }
  return null;
};

// Main dynamic chart component with the UI from BarDiagram
export const BarDiagram: React.FC<DynamicBarChartProps> = ({
  data,
  title = "GUEST LOYALTY COMPOSITE",
  summaryValue,
  timeLabel,
  barColor = "#650933", // Default bar color
}) => (
  <div className="bg-white rounded-lg shadow px-2 py-3 xs:px-4 xs:py-4 sm:px-6 sm:py-4 mx-4">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
      <div>
        <h2 className="text-base xs:text-lg md:text-xl font-semibold text-[#5D1130] leading-tight">
          {title}
        </h2>
        {summaryValue && (
          <div
            className="text-xs text-gray-400 mt-1"
            dangerouslySetInnerHTML={{ __html: summaryValue }}
          />
        )}
      </div>
      {timeLabel && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Year</span>
          <span className="font-semibold text-[#5D1130]">{timeLabel}</span>
        </div>
      )}
    </div>

    <div className="w-full h-48 xs:h-64 sm:h-72 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          barCategoryGap="50%"
          margin={{ top: 16, right: 10, left: 0, bottom: 0 }}
        >
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            stroke="#bdbdbd"
            fontSize={10}
          />
          <YAxis
            domain={[0, 10]}
            ticks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
            axisLine={false}
            tickLine={false}
            stroke="#bdbdbd"
            fontSize={10}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#00000000" }} />
          <Bar dataKey="value" radius={[6, 6, 3, 3]} barSize={50}>
            {data.map((_, idx) => (
              <Cell
                key={`cell-${idx}`}
                fill={barColor}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);