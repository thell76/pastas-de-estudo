import React from 'react';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import FeaturedCars from './components/FeaturedCars';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" />
      <Header />
      <main id="home">
        <HeroSlider />
        <FeaturedCars />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
