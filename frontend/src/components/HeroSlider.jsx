import React, { useCallback, useEffect, useState, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { heroSlides } from '../data/mock';

const HeroSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    duration: 20
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplayRef = useRef(null);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Setup autoplay
  useEffect(() => {
    if (!emblaApi) return;

    const play = () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
      autoplayRef.current = setInterval(() => {
        if (emblaApi) {
          emblaApi.scrollNext();
        }
      }, 4000);
    };

    // Start autoplay
    play();

    // Restart on user interaction
    emblaApi.on('pointerDown', () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    });

    emblaApi.on('pointerUp', () => {
      play();
    });

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [emblaApi]);

  // Setup selection listener
  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="embla h-full" ref={emblaRef}>
        <div className="embla__container h-full flex">
          {heroSlides.map((slide) => (
            <div key={slide.id} className="embla__slide flex-[0_0_100%] min-w-0 relative">
              <div className="relative h-full w-full">
                {/* Imagem de fundo */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                </div>

                {/* Card com informações do carro */}
                <div className="absolute inset-0 flex items-end justify-end p-8 md:p-16">
                  <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-lg p-6 md:p-8 max-w-md transform transition-all duration-500 hover:scale-105">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {slide.name}
                    </h2>
                    <div className="flex items-center gap-4 text-gray-300 mb-4">
                      <span className="text-sm">{slide.year}</span>
                      <span className="text-sm">•</span>
                      <span className="text-sm">{slide.motor}</span>
                    </div>
                    <p className="text-red-500 text-3xl font-bold mb-4">
                      {slide.price}
                    </p>
                    <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                      {slide.description}
                    </p>
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-6 transition-all duration-300"
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botões de navegação */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10 border border-white/20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10 border border-white/20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicadores (bolinhas) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`transition-all duration-300 rounded-full ${
              index === selectedIndex
                ? 'bg-red-600 w-10 h-3'
                : 'bg-white/40 w-3 h-3 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
