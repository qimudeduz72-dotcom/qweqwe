import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign } from "lucide-react";

const LoanCalculator = () => {
  const [price, setPrice] = useState(80000);
  const [down, setDown] = useState(10000);
  const [term, setTerm] = useState(60);
  const [rate, setRate] = useState(5.9);

  const loanAmount = price - down;
  const monthlyRate = rate / 100 / 12;
  const monthly =
    monthlyRate > 0
      ? (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term))
      : loanAmount / term;
  const totalPaid = monthly * term;
  const totalInterest = totalPaid - loanAmount;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-8">
        <div>
          <label className="mb-2 flex justify-between text-sm font-medium">
            Vehicle Price <span className="text-accent font-bold">${price.toLocaleString()}</span>
          </label>
          <Slider min={20000} max={300000} step={1000} value={[price]} onValueChange={([v]) => setPrice(v)} />
        </div>
        <div>
          <label className="mb-2 flex justify-between text-sm font-medium">
            Down Payment <span className="text-accent font-bold">${down.toLocaleString()}</span>
          </label>
          <Slider min={0} max={price * 0.5} step={500} value={[down]} onValueChange={([v]) => setDown(v)} />
        </div>
        <div>
          <label className="mb-2 flex justify-between text-sm font-medium">
            Loan Term <span className="text-accent font-bold">{term} months</span>
          </label>
          <Slider min={12} max={84} step={6} value={[term]} onValueChange={([v]) => setTerm(v)} />
        </div>
        <div>
          <label className="mb-2 flex justify-between text-sm font-medium">
            Interest Rate <span className="text-accent font-bold">{rate.toFixed(1)}%</span>
          </label>
          <Slider min={0} max={15} step={0.1} value={[rate]} onValueChange={([v]) => setRate(v)} />
        </div>
      </div>

      <Card className="border-0 bg-primary text-primary-foreground shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary-foreground">
            <DollarSign className="h-5 w-5 text-accent" /> Monthly Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-5xl font-extrabold text-accent">${monthly.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}<span className="text-lg font-normal text-primary-foreground/70">/mo</span></p>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-primary-foreground/20 pb-2">
              <span className="text-primary-foreground/70">Loan Amount</span>
              <span className="font-semibold">${loanAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b border-primary-foreground/20 pb-2">
              <span className="text-primary-foreground/70">Total Interest</span>
              <span className="font-semibold">${totalInterest.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-primary-foreground/70">Total Cost</span>
              <span className="font-semibold">${totalPaid.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
            </div>
          </div>
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
            Get Pre-Approved Today
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoanCalculator;
