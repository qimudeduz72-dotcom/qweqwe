export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  image: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  fuelType: string;
  horsepower: number;
  color: string;
  description: string;
}

export const cars: Car[] = [
  {
    id: 1,
    brand: "BMW",
    model: "M4 Competition",
    year: 2024,
    price: 82900,
    mileage: 1200,
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
    engine: "3.0L Twin-Turbo I6",
    transmission: "8-Speed Automatic",
    drivetrain: "RWD",
    fuelType: "Gasoline",
    horsepower: 503,
    color: "Alpine White",
    description: "The BMW M4 Competition delivers exhilarating performance with its twin-turbo inline-six engine and track-ready dynamics."
  },
  {
    id: 2,
    brand: "Mercedes-Benz",
    model: "AMG GT 63",
    year: 2024,
    price: 139900,
    mileage: 800,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
    engine: "4.0L V8 Biturbo",
    transmission: "9-Speed Automatic",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 577,
    color: "Obsidian Black",
    description: "The AMG GT 63 combines breathtaking power with luxurious grand touring comfort in a stunning four-door coupe."
  },
  {
    id: 3,
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2024,
    price: 230700,
    mileage: 500,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    engine: "3.7L Twin-Turbo Flat-6",
    transmission: "8-Speed PDK",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 640,
    color: "GT Silver Metallic",
    description: "The pinnacle of the 911 lineup, delivering supercar performance with everyday usability."
  },
  {
    id: 4,
    brand: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    price: 147800,
    mileage: 2100,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    engine: "Dual Electric Motors",
    transmission: "2-Speed Automatic",
    drivetrain: "AWD",
    fuelType: "Electric",
    horsepower: 637,
    color: "Daytona Gray",
    description: "Audi's flagship electric grand tourer combines stunning design with breathtaking electric performance."
  },
  {
    id: 5,
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    price: 89990,
    mileage: 3500,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    engine: "Tri-Motor Electric",
    transmission: "Single-Speed",
    drivetrain: "AWD",
    fuelType: "Electric",
    horsepower: 1020,
    color: "Pearl White",
    description: "The fastest accelerating production car ever made, with over 1,000 horsepower and cutting-edge technology."
  },
  {
    id: 6,
    brand: "Range Rover",
    model: "Sport SVR",
    year: 2023,
    price: 115900,
    mileage: 8200,
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    engine: "5.0L Supercharged V8",
    transmission: "8-Speed Automatic",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 575,
    color: "Santorini Black",
    description: "The ultimate performance SUV that combines luxury, capability, and thrilling V8 power."
  },
  {
    id: 7,
    brand: "Lexus",
    model: "LC 500",
    year: 2024,
    price: 98550,
    mileage: 4100,
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
    engine: "5.0L V8",
    transmission: "10-Speed Automatic",
    drivetrain: "RWD",
    fuelType: "Gasoline",
    horsepower: 471,
    color: "Infrared",
    description: "A breathtaking luxury coupe with a naturally aspirated V8 and handcrafted Japanese artistry."
  },
  {
    id: 8,
    brand: "Mercedes-Benz",
    model: "S 580 Sedan",
    year: 2024,
    price: 118900,
    mileage: 1800,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
    engine: "4.0L V8 Biturbo",
    transmission: "9-Speed Automatic",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 496,
    color: "Selenite Grey",
    description: "The benchmark of luxury sedans, featuring unparalleled comfort, technology, and refinement."
  },
  {
    id: 9,
    brand: "BMW",
    model: "X7 M60i",
    year: 2024,
    price: 106900,
    mileage: 5600,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    engine: "4.4L Twin-Turbo V8",
    transmission: "8-Speed Automatic",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 523,
    color: "Marina Bay Blue",
    description: "BMW's flagship luxury SUV delivers commanding presence with M Performance power."
  },
  {
    id: 10,
    brand: "Porsche",
    model: "Cayenne Turbo GT",
    year: 2024,
    price: 195000,
    mileage: 900,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    engine: "4.0L Twin-Turbo V8",
    transmission: "8-Speed Tiptronic",
    drivetrain: "AWD",
    fuelType: "Gasoline",
    horsepower: 631,
    color: "Carmine Red",
    description: "The fastest Cayenne ever built, blending SUV practicality with genuine sports car performance."
  },
];

export const brands = [...new Set(cars.map(c => c.brand))];
