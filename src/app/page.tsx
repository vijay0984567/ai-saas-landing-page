"use client";

import HeroSection from "@/components/sections/Hero";
import FeaturesSection from "@/components/sections/FeaturesSection";
import PricingSection from "@/components/sections/pricing";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SignupSection from "@/components/sections/SignupSection";
import PricingCalculatorSection from "@/components/sections/PricingCalculatorSection";
import DemoSection from "@/components/sections/DemoSection";
import BlogSection from "@/components/sections/BlogSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-[#0B0116] via-[#130525] to-[#1B0634] text-white">
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <SignupSection />
      <PricingCalculatorSection />
      <DemoSection />
      <BlogSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
