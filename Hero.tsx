import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-20 h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Pizza Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-demello-yellow text-demello-red font-bold text-sm mb-6 tracking-wide uppercase">
            A melhor da região
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-display">
            DeMello Pizzaria <br />
            <span className="text-demello-yellow">Peça hoje.</span> Apaixone-se para sempre.
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Ingredientes selecionados, massa artesanal e o sabor autêntico que você merece. Entregamos quentinho na sua porta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#services" 
              className="bg-demello-red hover:bg-red-700 text-white text-lg px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Ver Cardápio <ChevronRight size={20} />
            </a>
            <a 
              href="https://wa.me/5511999999999" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-demello-red text-white text-lg px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center"
            >
              Fazer Pedido
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};