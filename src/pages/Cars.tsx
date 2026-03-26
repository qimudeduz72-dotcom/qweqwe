import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { cars, brands } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const Cars = () => {
  const [brand, setBrand] = useState("all");
  const [maxPrice, setMaxPrice] = useState(300000);

  const filtered = cars.filter(
    (c) => (brand === "all" || c.brand === brand) && c.price <= maxPrice
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="container py-16">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Our Inventory</p>
          <h1 className="mt-2 text-4xl font-bold">Premium Vehicles</h1>
        </div>

        {/* Filters */}
        <div className="mb-10 flex flex-wrap items-end gap-6 rounded-lg border bg-card p-6">
          <div className="w-48">
            <label className="mb-2 block text-sm font-medium">Brand</label>
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger><SelectValue placeholder="All Brands" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands.map((b) => (
                  <SelectItem key={b} value={b}>{b}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="min-w-[250px] flex-1">
            <label className="mb-2 flex justify-between text-sm font-medium">
              Max Price <span className="text-accent">${maxPrice.toLocaleString()}</span>
            </label>
            <Slider min={20000} max={300000} step={5000} value={[maxPrice]} onValueChange={([v]) => setMaxPrice(v)} />
          </div>
          <Button variant="outline" onClick={() => { setBrand("all"); setMaxPrice(300000); }}>
            Reset
          </Button>
        </div>

        <p className="mb-6 text-sm text-muted-foreground">{filtered.length} vehicles found</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">No vehicles match your filters. Try adjusting your criteria.</p>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Cars;
