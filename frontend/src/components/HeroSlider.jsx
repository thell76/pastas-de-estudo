import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { heroSlides } from '../data/mock';

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? heroSlides.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentSlide = heroSlides[currentIndex];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="relative h-screen w-full">
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

            {/* Content Card */}
            <div className="absolute inset-0 flex items-end justify-end p-8 md:p-16">
              <div className="bg-black/70 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 max-w-md transform transition-all duration-500">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  {slide.name}
                </h2>
                <div className="flex items-center gap-4 text-gray-300 mb-5">
                  <span>{slide.year}</span>
                  <span>•</span>
                  <span>{slide.motor}</span>
                </div>
                <p className="text-red-500 text-4xl font-bold mb-5">
                  {slide.price}
                </p>
                <p className="text-gray-300 mb-7 leading-relaxed">
                  {slide.description}
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-7 text-lg">
                  Ver Detalhes
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/25 text-white p-4 rounded-full transition-all z-20 border border-white/30"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/25 text-white p-4 rounded-full transition-all z-20 border border-white/30"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'bg-red-600 w-12 h-4'
                : 'bg-white/50 w-4 h-4 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
