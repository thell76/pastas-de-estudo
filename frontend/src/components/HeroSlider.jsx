import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { heroSlides } from '../data/mock';

const HeroSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <div className="embla h-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {heroSlides.map((slide) => (
            <div key={slide.id} className="embla__slide">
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
                  <div className="bg-black/70 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 max-w-md">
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
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/25 text-white p-4 rounded-full transition-all z-20 border border-white/30"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/25 text-white p-4 rounded-full transition-all z-20 border border-white/30"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`transition-all duration-300 rounded-full ${
              index === selectedIndex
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
