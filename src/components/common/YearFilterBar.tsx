import { CircleChevronLeft, CircleChevronRight } from 'lucide-react';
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
    <div className='bg-primary/10 mx-4 py-2 rounded-md'>
      <div className='flex items-center justify-between px-4'>
        <button onClick={handlePrevious} disabled={!canGoBack}>
          <CircleChevronLeft 
            className={`w-8 h-8 ${canGoBack ? 'text-primary hover:bg-primary hover:text-white rounded-full cursor-pointer' : 'text-gray-400'}`} 
          />
        </button>
        <span className='text-lg font-semibold text-primary'>{selectedYear}</span>
        <button onClick={handleNext} disabled={!canGoForward}>
          <CircleChevronRight
            className={`w-8 h-8 ${canGoForward ? 'text-primary hover:bg-primary hover:text-white rounded-full cursor-pointer' : 'text-gray-400'}`}
          />
        </button>
      </div>
    </div>
  );
};