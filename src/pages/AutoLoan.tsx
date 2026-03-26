import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoanCalculator from "@/components/LoanCalculator";

const AutoLoan = () => (
  <div className="min-h-screen">
    <Navbar />
    <section className="container py-16">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Financing</p>
        <h1 className="mt-2 text-4xl font-bold">Auto Loan Calculator</h1>
        <p className="mt-4 text-muted-foreground">
          Estimate your monthly payment and find the perfect financing plan. Adjust the sliders to see real-time results.
        </p>
      </div>
      <LoanCalculator />
    </section>
    <Footer />
  </div>
);

export default AutoLoan;
