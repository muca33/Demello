import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="footer" className="bg-[#2D2D2D] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Column */}
          <div>
            <span className="font-display text-3xl text-demello-yellow mb-4 block">DeMello</span>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tradição em servir a melhor pizza da cidade. Ingredientes frescos, amor em cada fatia e entrega rápida para sua família.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-demello-yellow transition"><Instagram size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-demello-yellow transition"><Facebook size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-demello-yellow transition"><Twitter size={24} /></a>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Contatos</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-demello-red shrink-0" size={20} />
                <span>Rua das Pizzas, 123 - Centro<br />São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-demello-red shrink-0" size={20} />
                <span>(11) 9999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-demello-red shrink-0" size={20} />
                <span>contato@demellopizzaria.com</span>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Horário de Funcionamento</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Segunda - Quinta</span>
                <span>18:00 - 23:00</span>
              </li>
              <li className="flex justify-between text-white font-medium">
                <span>Sexta - Domingo</span>
                <span>18:00 - 01:00</span>
              </li>
            </ul>
            <div className="mt-8">
                <a href="https://wa.me/5511999999999" className="w-full bg-demello-green hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition text-center block">
                    Pedir Agora
                </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} DeMello Pizzaria Delivery. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};