

# BECU Premium Cars Website

A minimal and clean multi-page website for BECU, a premium car dealership based in Mississippi.

## Pages & Features

### 1. Home Page
- Hero section with full-width premium car image and tagline
- Featured vehicles carousel (3-4 highlighted cars)
- Quick links to Auto Loan Calculator and inventory
- "Why Choose BECU" benefits section (warranty, financing, trade-in)
- Customer testimonials section

### 2. Cars / Inventory Page
- Grid of 8-10 premium cars with photos (using Unsplash car images)
- Mix of medium and high-end vehicles (BMW, Mercedes, Audi, Porsche, Tesla, etc.)
- Each card: car image, name, year, price, mileage, "View Details" button
- Filter by price range and brand
- Detail modal with specs and "Apply for Loan" CTA

### 3. Auto Loan Calculator Page
- Interactive loan calculator with sliders/inputs for:
  - Vehicle price, down payment, loan term (12-84 months), interest rate
- Real-time monthly payment display
- Amortization summary
- "Get Pre-Approved" CTA button

### 4. About Page
- Company story and mission
- Team values section
- Stats (years in business, cars sold, happy customers)

### 5. Contact Page
- Contact form (name, email, phone, message)
- Random Mississippi address with embedded Google Maps iframe
- Phone number and email
- Business hours

### Global Elements
- Sticky navbar with BECU logo, page links, and "Get Pre-Approved" CTA button
- Footer with links, social icons, and copyright
- Smooth scroll and page transitions
- Fully responsive (mobile-first)

## Design System
- **Colors**: Dark navy primary (#1a1f36), white background, subtle gray accents, gold/amber accent for CTAs
- **Typography**: Clean sans-serif (Inter via Google Fonts or system font)
- **Style**: Minimal, lots of whitespace, large imagery, subtle shadows

## Technical Approach
- React Router for multi-page navigation
- All pages as separate components under `src/pages/`
- Shared layout component with Navbar and Footer
- Loan calculator with React state (no backend needed)
- Unsplash URLs for car imagery
- Lucide icons throughout
- Tailwind for all styling

## File Structure
```
src/
  components/
    Navbar.tsx
    Footer.tsx
    CarCard.tsx
    LoanCalculator.tsx
    HeroSection.tsx
    TestimonialCard.tsx
  pages/
    Index.tsx (Home)
    Cars.tsx
    AutoLoan.tsx
    About.tsx
    Contact.tsx
  data/
    cars.ts (car inventory data)
```

