import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Gauge, Cog, ArrowRight } from 'lucide-react';
import { featuredCars } from '../data/mock';

const FeaturedCars = () => {
  return (
    <section id="featured" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Carros em <span className="text-red-600">Destaque</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Descubra nossa seleção exclusiva de veículos premium e de luxo
          </p>
        </div>

        {/* Grid de Carros */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <Card
              key={car.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                  {car.year}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-black mb-2 group-hover:text-red-600 transition-colors">
                  {car.name}
                </h3>
                <p className="text-3xl font-bold text-red-600 mb-4">{car.price}</p>
                
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Gauge className="w-5 h-5 text-red-600" />
                    <span className="text-sm">{car.mileage}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Cog className="w-5 h-5 text-red-600" />
                    <span className="text-sm">{car.motor} • {car.transmission}</span>
                  </div>
                </div>

                <Button className="w-full bg-black hover:bg-red-600 text-white font-semibold py-6 transition-all duration-300 group">
                  Ver Detalhes
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
