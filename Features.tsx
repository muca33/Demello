import React from 'react';
import { Clock, Star, ShieldCheck, Truck } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: <Clock className="w-12 h-12 text-demello-yellow" />,
      title: "Entrega Rápida",
      description: "Seu pedido chega quentinho e no prazo combinado."
    },
    {
      icon: <Star className="w-12 h-12 text-demello-yellow" />,
      title: "Qualidade Premium",
      description: "Ingredientes selecionados para o melhor sabor."
    },
    {
      icon: <ShieldCheck className="w-12 h-12 text-demello-yellow" />,
      title: "Segurança Total",
      description: "Higiene rigorosa no preparo e na entrega."
    },
    {
      icon: <Truck className="w-12 h-12 text-demello-yellow" />,
      title: "Delivery Grátis*",
      description: "Consulte a área de cobertura para entrega grátis."
    }
  ];

  return (
    <section className="bg-demello-green py-20 text-white relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white opacity-5"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-white opacity-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition duration-300">
              <div className="mb-4 p-3 bg-demello-red rounded-full shadow-lg">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p className="text-gray-200 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};