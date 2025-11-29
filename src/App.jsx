// import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import AboutUsPage from "./Pages/AboutUsPage";
import ServicesPage from "./Pages/ServicesPage";
import TeamPage from "./Pages/TeamPage";
import Contact from "./Pages/Contact";

function App() {
  return (
    <div className="font-sans text-gray-900">
      
      <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
      
      
    </div>
  );
}

export default App;

