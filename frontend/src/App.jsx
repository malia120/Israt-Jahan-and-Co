import React from "react";
import './App.css';
import Navigation from "./Components/Navigation";
import TaxDates from "./Components/TaxDates";
import Footer from "./Components/Footer";
import Home from './Pages/Home';
import About from './Pages/About';
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";

// The website is one long page.
// Each component below is one part of the page, from top to bottom.
function App() {
  return (
    <>
      <Navigation />
      <main>
        <Home />
        <TaxDates />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
