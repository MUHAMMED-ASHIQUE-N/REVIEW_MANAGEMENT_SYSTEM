import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import CompositePage from "./pages/CompositePage"; // ✅ Import the new reusable page
import { ChartProvider } from "./context/ChartContext";
import { FilterProvider } from "./context/FilterContext";

function App() {
  return (
    <ChartProvider>
      <FilterProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            {/* ✅ Pass the composite name as a prop for each route */}
            <Route path="gust-loyality-composit" element={<CompositePage compositeName="GUEST LOYALTY COMPOSITE" />} />
            <Route path="arrival-composite" element={<CompositePage compositeName="Arrival Composite" />} />
            <Route path="physical-composite" element={<CompositePage compositeName="Physical Composite" />} />
            <Route path="service-composite" element={<CompositePage compositeName="Service Composite" />} />
            <Route path="food-and-beverage-composite" element={<CompositePage compositeName="FOOD AND BEVERAGE COMPOSITE" />} />
          </Route>
        </Routes>
      </FilterProvider>
    </ChartProvider>
  );
}

export default App;