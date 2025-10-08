  import React, { useState, useEffect } from 'react';
  import { useFilters } from '../context/FilterContext';
  import { useChart } from '../context/ChartContext';
  import { reviewData } from '../Constant/reviewData';
  import { calculateCompositeData, calculateQuestionAverages } from '../utils/analytics';

  // Import your dynamic charts
  import {  BarDiagram} from '../components/Charts/BarDiagram';
  import { PieChartt } from '../components/Charts/PieChartt';
  import { LineChartt } from '../components/Charts/LineChartt';

  // Import UI components
  import { FilterBar } from '../components/common/FilterBar';
  import StatsBar from '../components/common/StatsBar';

  // This is a new, small component for the breakdown charts on the side
  const BreakdownChart: React.FC<{data: {name: string, value: number}}> = ({ data }) => {
      // A simple presentation of the single-value data for a donut chart
      const chartData = [
          { name: data.name, value: data.value },
          { name: 'Remaining', value: 10 - data.value } // To complete the circle out of 10
      ];
      console.log(data);
      
      return (
          <div className='w-full text-center py-4 bg-[#FAFBFF] rounded-lg shadow-md'>
              <h3 className='font-semibold text-gray-700'>{data.name}</h3>
              <PieChartt  data={chartData} />
              <p className='font-bold text-xl text-primary '>{data.value.toFixed(2)}</p>
          </div>
      )
  }

  // The main reusable page component
  interface CompositePageProps {
    compositeName: string;
  }

  const CompositePage: React.FC<CompositePageProps> = ({ compositeName }) => {
    const { activeChart } = useChart();
    const { selectedYear, selectedPeriod, selectedMonth } = useFilters();

    const [mainChartData, setMainChartData] = useState([]);
    const [breakdownData, setBreakdownData] = useState([]);
      const [isLoading, setIsLoading] = useState(true);
    const cardStyle = "bg-white p-4 rounded-lg shadow-md";
    useEffect(() => {
      // ... your existing useEffect logic ...
      setIsLoading(true);
      const yearlyData = reviewData.filter(r => new Date(r.submittedAt).getFullYear() === selectedYear);
      const mainData = calculateCompositeData(yearlyData, compositeName, selectedPeriod, selectedMonth);
      setMainChartData(mainData);
      const breakdown = calculateQuestionAverages(yearlyData, compositeName);
      setBreakdownData(breakdown);
      setIsLoading(false);
    }, [selectedYear, selectedPeriod, selectedMonth, compositeName]);

    const renderActiveChart = () => {
      switch (activeChart) {
        case 'bar':
          return <BarDiagram data={mainChartData} title={compositeName} />;
        case 'pie':
          return < PieChartt data={mainChartData} title={compositeName} />;
        case 'line':
          return <LineChartt data={mainChartData} title={compositeName} />;
        default:
          return <BarDiagram data={mainChartData} title={compositeName} />;
      }
    };

    return (
      <>
  <StatsBar/>
  <FilterBar/> {/* FilterBar now controls the state via context */}
  <div className='w-full gap-6 px-4 pb-6 grid grid-cols-1 lg:grid-cols-2'> {/* 🎨 Main grid container */}
    
    {/* 🎨 Main Chart Area */}
    <div className={`mt-4 w-full lg:col-span-2 lg:row-span-2 ${cardStyle}`}>
      {renderActiveChart()}
    </div>

    {/* 🎨 Side Breakdown Charts Area */}
    {isLoading ? (
      <div className="text-center p-4 text-gray-500">Loading...</div>
    ) : breakdownData.length > 0 ? (
      <>
        {/* First Breakdown Chart */}
        <div className={`mt-4 ${cardStyle}`}>
          <BreakdownChart data={breakdownData[0]} />
        </div>

        {/* The Rest of the Breakdown Charts */}
        {/* These will automatically flow into the next available grid cells */}
        {breakdownData.slice(1).map(item => (
          <div key={item.name} className={`${cardStyle}`}>
            <BreakdownChart data={item} />
          </div>
        ))}
      </>
    ) : (
      <div className="text-center p-4 text-gray-500">No breakdown data.</div>
    )}
  </div>
  </>
    );
  };

  export default CompositePage;