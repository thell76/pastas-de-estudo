import React from 'react';
import { Shield, Award, Users, TrendingUp } from 'lucide-react';
import { companyInfo } from '../data/mock';

const About = () => {
  const iconMap = {
    Shield: Shield,
    Award: Award,
    Users: Users,
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Lado Esquerdo - Texto */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Sobre a <span className="text-red-600">AutoPrime Motors</span>
            </h2>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {companyInfo.tagline}
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              {companyInfo.description}
            </p>

            {/* Valores */}
            <div className="space-y-6">
              {companyInfo.values.map((value, index) => {
                const Icon = iconMap[value.icon];
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="bg-red-600 p-3 rounded-lg flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-black mb-2">{value.title}</h3>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lado Direito - Estatísticas */}
          <div className="grid grid-cols-2 gap-6">
            {companyInfo.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-black text-white p-8 rounded-lg text-center transform hover:scale-105 transition-transform duration-300"
              >
                <div className="text-5xl font-bold text-red-600 mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
