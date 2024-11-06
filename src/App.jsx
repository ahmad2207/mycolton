// import React from "react";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import AboutSection from "./Components/AboutSection";
import ServicesSection from "./Components/ServicesSection";
import ProductsSection from "./Components/ProductsSection";
import WhyChooseUs from "./Components/WhyChooseUs";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUs />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
