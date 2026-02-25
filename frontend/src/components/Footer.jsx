import React from 'react';
import { Facebook, Instagram, Twitter, Phone } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: contactInfo.social.facebook, label: 'Facebook' },
    { icon: Instagram, href: contactInfo.social.instagram, label: 'Instagram' },
    { icon: Twitter, href: contactInfo.social.twitter, label: 'Twitter' },
    { icon: Phone, href: contactInfo.social.whatsapp, label: 'WhatsApp' },
  ];

  const quickLinks = [
    { label: 'Início', href: '#home' },
    { label: 'Veículos', href: '#featured' },
    { label: 'Sobre', href: '#about' },
    { label: 'Contato', href: '#contact' },
  ];

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Coluna 1 - Sobre */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">AutoPrime</span>
              <span className="text-red-600"> Motors</span>
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Há mais de 15 anos oferecendo veículos premium com excelência e confiança. 
              Sua concessionária de luxo em São Paulo.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 hover:bg-red-600 p-3 rounded-full transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Coluna 2 - Links Rápidos */}
          <div>
            <h4 className="text-lg font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-red-600 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3 - Contato */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{contactInfo.phone}</li>
              <li>{contactInfo.email}</li>
              <li className="text-sm">{contactInfo.address}</li>
              <li className="text-sm pt-2">{contactInfo.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} AutoPrime Motors. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
