import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <Router>
      {/* Smooth scroll behavior */}
      <div className="scroll-smooth">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <main className="pt-16">
                {/* Prevent overlap with sticky navbar */}

                {/* HERO */}
                <HeroSection />

                {/* SERVICES */}
                <ServicesSection />

                {/* CONTACT */}
                <ContactForm />

                {/* FOOTER */}
                <Footer />
              </main>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
