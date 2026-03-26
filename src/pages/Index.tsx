import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CarCard from "@/components/CarCard";
import TestimonialCard from "@/components/TestimonialCard";
import { cars } from "@/data/cars";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Banknote, ArrowLeftRight, ArrowRight } from "lucide-react";

const benefits = [
  { icon: Shield, title: "Certified Quality", desc: "Every vehicle undergoes a rigorous 150-point inspection." },
  { icon: Banknote, title: "Flexible Financing", desc: "Competitive rates with terms up to 84 months." },
  { icon: ArrowLeftRight, title: "Easy Trade-In", desc: "Get top dollar for your current vehicle instantly." },
];

const testimonials = [
  { name: "James W.", text: "BECU made buying my dream Porsche effortless. The financing was seamless and the team was incredibly professional.", rating: 5 },
  { name: "Sarah M.", text: "Best car buying experience I've ever had. No pressure, fair pricing, and they delivered the car to my door.", rating: 5 },
  { name: "David L.", text: "Found an amazing deal on a BMW M4. The loan calculator on their site helped me plan everything beforehand.", rating: 5 },
];

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />

    {/* Benefits */}
    <section className="container py-20">
      <h2 className="mb-12 text-center text-3xl font-bold">Why Choose BECU</h2>
      <div className="grid gap-8 sm:grid-cols-3">
        {benefits.map((b) => (
          <div key={b.title} className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
              <b.icon className="h-6 w-6 text-accent" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Featured Cars */}
    <section className="bg-secondary py-20">
      <div className="container">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Our Collection</p>
            <h2 className="mt-2 text-3xl font-bold">Featured Vehicles</h2>
          </div>
          <Button asChild variant="ghost" className="hidden sm:flex">
            <Link to="/cars">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.slice(0, 3).map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline">
            <Link to="/cars">View All Cars</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="container py-20">
      <h2 className="mb-12 text-center text-3xl font-bold">What Our Customers Say</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} {...t} />
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary py-20 text-center text-primary-foreground">
      <div className="container">
        <h2 className="text-3xl font-bold">Ready to Find Your Perfect Car?</h2>
        <p className="mx-auto mt-4 max-w-lg text-primary-foreground/70">
          Browse our premium inventory or use our auto loan calculator to get started today.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/cars">Browse Cars</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-muted-foreground bg-accent text-secondary-foreground">
            <Link to="/auto-loan">Loan Calculator</Link>
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Index;
