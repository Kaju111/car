import { ChevronDown } from "lucide-react";
import { manufacturers } from "@/data/cars";

const FilterDropdown = ({
  selectedManufacturer,
  onSelectManufacturer,
  onClearFilter,
}) => {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <div className="relative">
        <select
          value={selectedManufacturer}
          onChange={(e) => onSelectManufacturer(e.target.value)}
          className="appearance-none bg-secondary border border-border  rounded-lg px-5 py-3 pr-10 text-foreground font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold min-w-[220px] shadow-[0_0_18px_rgba(249,115,22,0.55)]"
        >
          <option value="">Select Manufacturer</option>
          {manufacturers.map((manufacturer) => (
            <option key={manufacturer} value={manufacturer}>
              {manufacturer}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
      </div>

      <button
        onClick={onClearFilter}
        className="bg-secondary border-[1px] border-yellow-200 rounded-md px-5 py-3 text-foreground font-medium transition-all hover:border-gold hover:text-gold"
      >
        Clear Filter
      </button>
    </div>
  );
};

export default FilterDropdown;
