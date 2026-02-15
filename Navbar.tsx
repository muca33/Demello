import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Cardápio', href: '#services' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Contato', href: '#footer' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-demello-red text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="font-display text-3xl text-demello-yellow">DeMello</span>
            <span className="font-semibold text-lg hidden sm:block">Pizzaria Delivery</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-demello-yellow transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center">
            <a 
              href="https://wa.me/5511999999999" 
              className="bg-demello-green hover:bg-green-700 text-white px-5 py-2 rounded-full font-bold transition-all duration-300 flex items-center gap-2 shadow-md transform hover:scale-105"
            >
              <Phone size={18} />
              Peça no WhatsApp
            </a>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="bg-demello-red inline-flex items-center justify-center p-2 rounded-md text-white hover:text-demello-yellow focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-demello-red border-t border-red-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-demello-yellow block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5511999999999"
              className="w-full bg-demello-green text-white px-5 py-3 rounded-md font-bold mt-4 flex justify-center items-center gap-2"
            >
              <Phone size={18} />
              Peça no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};