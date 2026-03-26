import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-primary text-primary-foreground">
    <div className="container py-12">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-4 text-lg font-bold">BECU</h3>
          <p className="text-sm text-primary-foreground/70">
            Mississippi's premier destination for luxury and premium vehicles since 2015.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/cars" className="hover:text-accent transition-colors">Browse Cars</Link>
            <Link to="/auto-loan" className="hover:text-accent transition-colors">Auto Loan Calculator</Link>
            <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>742 Magnolia Avenue</span>
            <span>Ridgeland, MS 39157</span>
            <span>(601) 555-0182</span>
            <span>info@becucars.com</span>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Hours</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>Mon–Fri: 9:00 AM – 7:00 PM</span>
            <span>Saturday: 10:00 AM – 5:00 PM</span>
            <span>Sunday: Closed</span>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} BECU Premium Cars. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
