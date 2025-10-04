import React, { useState, useEffect } from 'react';

// ✅ STEP 1: Import everything you need
// Make sure to import your DYNAMIC chart components
import { BarDiagram} from '../components/Charts/BarDiagram';
import { PieChartt } from '../components/Charts/PieChartt';
import {  LineChartt} from '../components/Charts/LineChartt';

// Import hooks, data, and the new processing function
import { useChart } from '../context/ChartContext';
import { useFilters } from '../context/FilterContext';
import { reviewData } from '../Constant/reviewData'; 
import { processChartData } from '../utils/analytics'; // The powerful new function

// Import UI components
import { FilterBar } from '../components/common/FilterBar';
import StatsBar from '../components/common/StatsBar';

const Dashboard: React.FC = () => {
  const { activeChart } = useChart();
  // ✅ STEP 2: Get the live filter state from the context
  const { selectedYear, selectedPeriod, selectedMonth } = useFilters();

  // State to hold the data that will be passed to the charts
  const [chartData, setChartData] = useState([]);
  const [chartTitle, setChartTitle] = useState('');

  // ✅ STEP 3: The main useEffect that reacts to ANY filter change
  useEffect(() => {
    // Filter the raw data based on the selected year first
    const yearlyData = reviewData.filter(
      (r) => new Date(r.submittedAt).getFullYear() === selectedYear
    );

    // Process the year-specific data based on the selected period (and month if weekly)
    const processedData = processChartData(yearlyData, selectedPeriod, selectedMonth);
    
    // Update the chart data state, which will cause a re-render
    setChartData(processedData);

    // Optional: Update the title dynamically
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if (selectedPeriod === 'Weekly') {
        setChartTitle(`Weekly Scores for ${months[selectedMonth]}, ${selectedYear}`);
    } else if (selectedPeriod === 'Monthly') {
        setChartTitle(`Monthly Scores for ${selectedYear}`);
    } else {
        setChartTitle(`Overall Score for ${selectedYear}`);
    }

  }, [selectedYear, selectedPeriod, selectedMonth]); // Dependency array is key!

  // ✅ STEP 4: The render function now uses the dynamic state and components
  const renderActiveChart = () => {
    switch (activeChart) {
      case 'bar':
        return <BarDiagram data={chartData} title={chartTitle} />;
      case 'pie':
        return <PieChartt style="p-6 shadow-md bg-[#FAFBFF]  m-5" data={chartData} title={chartTitle} />;
      case 'line':
        return <LineChartt data={chartData} title={chartTitle} />;
      default:
        return <BarDiagram data={chartData} title={chartTitle} />;
    }
  };

  return (
    <div>
      <StatsBar />
      {/* FilterBar now controls the state via context */}
      <FilterBar /> 
      <div className="mt-4">
        {renderActiveChart()}
      </div>
    </div>
  );
};

export default Dashboard;