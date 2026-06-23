import React from "react";
import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { TrustIndicators } from "@/sections/TrustIndicators";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { WhyChooseUs } from "@/sections/WhyChooseUs";
import { AppointmentForm } from "@/sections/AppointmentForm";
import { Testimonials } from "@/sections/Testimonials";
import { Gallery } from "@/sections/Gallery";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { FloatingUtilities } from "@/sections/FloatingUtilities";

export default function Home() {
  return (
    <div className="w-full relative bg-background">
      <FloatingUtilities />
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <About />
        <Services />
        <WhyChooseUs />
        <AppointmentForm />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
