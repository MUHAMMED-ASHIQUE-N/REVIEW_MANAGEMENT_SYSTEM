import React, { createContext, useContext, useState, useMemo } from 'react';
import { reviewData } from '../Constant/reviewData'; // Import your raw data

// Define the shape of our filter state
interface FilterState {
  availableYears: number[];
  selectedYear: number;
  selectedPeriod: 'Monthly' | 'Weekly' | 'Yearly';
  selectedMonth: number; // 0 for Jan, 1 for Feb, etc.
  setYear: (year: number) => void;
  setPeriod: (period: 'Monthly' | 'Weekly' | 'Yearly') => void;
  setMonth: (month: number) => void;
}

// Create the context
const FilterContext = createContext<FilterState | undefined>(undefined);

// Create the provider component
export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Dynamically find all unique years from your dataset
  const availableYears = useMemo(() => {
    const years = new Set(reviewData.map(r => new Date(r.submittedAt).getFullYear()));
    return Array.from(years).sort((a, b) => b - a); // Sort descending
  }, []);

  // Set the initial state
  const [selectedYear, setYear] = useState<number>(availableYears[0] || new Date().getFullYear());
  const [selectedPeriod, setPeriod] = useState<'Monthly' | 'Weekly' | 'Yearly'>('Monthly');
  const [selectedMonth, setMonth] = useState<number>(0); // Default to January

  const value = {
    availableYears,
    selectedYear,
    selectedPeriod,
    selectedMonth,
    setYear,
    setPeriod,
    setMonth,
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
};

// Create a custom hook for easy access
export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};