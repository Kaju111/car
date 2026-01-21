import { useState } from "react";
import Navbar from "@/components/Navbar";
import CarCard from "@/components/CarCard";
import FilterDropdown from "@/components/FilterDropdown";
import { cars } from "@/data/cars";

const Index = () => {
  const [selectedManufacturer, setSelectedManufacturer] = useState("");

  const filteredCars = selectedManufacturer
    ? cars.filter((car) => car.manufacturer === selectedManufacturer)
    : cars;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-6">
        <FilterDropdown
          selectedManufacturer={selectedManufacturer}
          onSelectManufacturer={setSelectedManufacturer}
          onClearFilter={() => setSelectedManufacturer("")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No cars found for the selected manufacturer.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
