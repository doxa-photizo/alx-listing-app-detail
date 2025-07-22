import { useState } from "react";
import Pill from "./Pill";

const filters = [
  "Top Villa",
  "Self Check-in",
  "Free Breakfast",
  "Near Beach",
  "Countryside",
  "Luxury",
  "Budget",
];

const FilterSection = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap gap-2 px-4 py-6">
      {filters.map((filter) => (
        <Pill
          key={filter}
          label={filter}
          active={activeFilter === filter}
          onClick={() => setActiveFilter(filter)}
        />
      ))}
    </div>
  );
};

export default FilterSection;
