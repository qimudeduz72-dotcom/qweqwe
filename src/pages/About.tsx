import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Users, Car, Clock } from "lucide-react";

const stats = [
  { icon: Clock, value: "10+", label: "Years in Business" },
  { icon: Car, value: "2,500+", label: "Cars Sold" },
  { icon: Users, value: "1,800+", label: "Happy Customers" },
  { icon: Award, value: "4.9★", label: "Average Rating" },
];

const About = () => (
  <div className="min-h-screen">
    <Navbar />

    {/* Hero */}
    <section className="bg-primary py-20 text-primary-foreground">
      <div className="container max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">About Us</p>
        <h1 className="mt-4 text-4xl font-bold">Driving Excellence Since 2015</h1>
        <p className="mt-6 text-lg text-primary-foreground/70">
          BECU Premium Cars was founded with a simple mission: make luxury cars accessible to everyone in Mississippi through transparency, quality, and exceptional service.
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="container -mt-8">
      <div className="grid gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border bg-card p-6 text-center shadow-md">
            <s.icon className="mx-auto mb-3 h-6 w-6 text-accent" />
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Story */}
    <section className="container py-20">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            What started as a small family dealership in Ridgeland, Mississippi, has grown into one of the state's most trusted premium car dealers. We believe that buying a luxury vehicle should be an experience — not a hassle.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Every car in our inventory is hand-selected and put through a rigorous 150-point inspection. We work with multiple lenders to offer competitive financing rates, and our team is committed to finding the perfect vehicle for every customer.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">Our Values</h2>
          <ul className="mt-4 space-y-4">
            {[
              { title: "Transparency", desc: "No hidden fees, no pressure. Every price you see is the price you pay." },
              { title: "Quality First", desc: "We only sell vehicles that meet our strict quality standards." },
              { title: "Customer Focus", desc: "Your satisfaction drives everything we do, from browsing to long after the sale." },
            ].map((v) => (
              <li key={v.title} className="border-l-2 border-accent pl-4">
                <h3 className="font-semibold">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default About;
