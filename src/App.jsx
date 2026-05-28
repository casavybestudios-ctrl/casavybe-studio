import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Portfolio from "./sections/Portfolio";
import Services from "./sections/Services";
import Difference from "./sections/Difference";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./components/Footer";

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

useEffect(() => {
  const moveCursor = (e) => {
    setPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  window.addEventListener("mousemove", moveCursor);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
  };
}, []);
  return (
    <div className="bg-[#0A0A0A] text-white overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Difference />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}