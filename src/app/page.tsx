"use client";

import { Hero } from "./components/hero";
import { WhySection } from "./components/why-section";
import { HowItWorks } from "./components/how-it-works";
import { EarlyAccess } from "./components/early-access";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Hero />
      <WhySection />
      <HowItWorks />
      <EarlyAccess />
      <Footer />
    </div>
  );
}
