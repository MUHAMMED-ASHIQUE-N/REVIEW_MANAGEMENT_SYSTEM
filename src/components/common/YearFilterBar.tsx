import { ChevronLeft, ChevronRight, CircleChevronLeft, CircleChevronRight } from 'lucide-react';
import React from 'react';
import { useFilters } from '../../context/FilterContext';

export const YearFilterBar: React.FC = () => {
  const { selectedYear, setYear, availableYears } = useFilters();

  const currentIndex = availableYears.indexOf(selectedYear);
  const canGoBack = currentIndex < availableYears.length - 1;
  const canGoForward = currentIndex > 0;

  const handlePrevious = () => {
    if (canGoBack) setYear(availableYears[currentIndex + 1]);
  };

  const handleNext = () => {
    if (canGoForward) setYear(availableYears[currentIndex - 1]);
  };

  return (
    <div className='bg-secondary/30 mx-4 py-1 rounded-[20px] min-w-[400px]'> 
      <div className='flex items-center justify-between px-4'>
        <button onClick={handlePrevious} disabled={!canGoBack}>
          <ChevronLeft 
            className={`w-8 h-8 ${canGoBack ? 'text-primary hover:bg-primary hover:text-white rounded-full cursor-pointer' : 'text-gray-400'}`} 
          />
        </button>
        <span className='text-lg font-semibold text-primary'>{selectedYear}</span>
        <button onClick={handleNext} disabled={!canGoForward}>
          <ChevronRight
            className={`w-8 h-8 ${canGoForward ? 'text-primary hover:bg-primary hover:text-white rounded-full cursor-pointer' : 'text-gray-400'}`}
          />
        </button>
      </div>
    </div>
  );
};