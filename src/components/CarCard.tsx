import { Car } from "@/data/cars";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Fuel, Gauge, Settings2 } from "lucide-react";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="group overflow-hidden border-0 shadow-md transition-shadow hover:shadow-xl">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={car.image}
            alt={`${car.year} ${car.brand} ${car.model}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute left-3 top-3 rounded bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
            {car.year}
          </div>
        </div>
        <CardContent className="p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{car.brand}</p>
          <h3 className="mt-1 text-lg font-bold text-foreground">{car.model}</h3>
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Gauge className="h-3.5 w-3.5" />{car.mileage.toLocaleString()} mi</span>
            <span className="flex items-center gap-1"><Fuel className="h-3.5 w-3.5" />{car.fuelType}</span>
            <span className="flex items-center gap-1"><Settings2 className="h-3.5 w-3.5" />{car.horsepower} hp</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-bold text-foreground">${car.price.toLocaleString()}</span>
            <Button size="sm" variant="outline" onClick={() => setOpen(true)}>View Details</Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{car.year} {car.brand} {car.model}</DialogTitle>
            <DialogDescription>{car.description}</DialogDescription>
          </DialogHeader>
          <img src={car.image} alt={car.model} className="aspect-video w-full rounded-lg object-cover" />
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-muted-foreground">Engine:</span> {car.engine}</div>
            <div><span className="text-muted-foreground">Transmission:</span> {car.transmission}</div>
            <div><span className="text-muted-foreground">Drivetrain:</span> {car.drivetrain}</div>
            <div><span className="text-muted-foreground">Horsepower:</span> {car.horsepower} hp</div>
            <div><span className="text-muted-foreground">Fuel Type:</span> {car.fuelType}</div>
            <div><span className="text-muted-foreground">Color:</span> {car.color}</div>
            <div><span className="text-muted-foreground">Mileage:</span> {car.mileage.toLocaleString()} mi</div>
            <div><span className="text-muted-foreground">Price:</span> <strong>${car.price.toLocaleString()}</strong></div>
          </div>
          <Button asChild className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/auto-loan" onClick={() => setOpen(false)}>Apply for Auto Loan</Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CarCard;
