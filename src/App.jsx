import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Schedule from "./components/Schedule";
import Rulebooks from "./components/Rulebooks";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-avishkar-dark via-gray-900 to-avishkar-dark overflow-x-hidden">
      <Header />
      <Hero />
      <Events />
      <Schedule />
      <Rulebooks />
      <Footer />
    </div>
  );
}

export default App;
