import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => (
  <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-primary">
    <div
      className="absolute inset-0 bg-cover bg-center opacity-30"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80')" }}
    />
    <div className="container relative z-10 py-20">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Premium Cars · Mississippi
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
          Drive Your Dream.
          <br />
          <span className="text-accent">Own the Road.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-primary-foreground/80">
          Discover our hand-picked collection of luxury and performance vehicles. Flexible auto financing available.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/cars">Browse Inventory <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-muted-foreground bg-accent text-secondary-foreground">
            <Link to="/auto-loan">Loan Calculator</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
