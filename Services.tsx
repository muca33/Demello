import React from 'react';
import { Pizza, Coffee, Utensils, Sandwich } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, image }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
    <div className="h-48 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-demello-yellow p-2 rounded-full text-demello-red shadow-md">
        {icon}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold text-demello-green mb-3 font-display">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <button className="text-demello-red font-bold uppercase text-sm tracking-wide hover:underline">
        Ver opções &rarr;
      </button>
    </div>
  </div>
);

export const Services = () => {
  const services = [
    {
      title: "Pizzas Artesanais",
      description: "Sabores clássicos e especiais feitos com massa de longa fermentação e ingredientes frescos.",
      icon: <Pizza size={24} />,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lanches Gourmet",
      description: "Hambúrgueres suculentos e sanduíches montados na hora para matar sua fome.",
      icon: <Sandwich size={24} />,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Porções e Batatas",
      description: "Batatas fritas crocantes com cheddar e bacon, anéis de cebola e muito mais.",
      icon: <Utensils size={24} />,
      image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Bebidas Geladas",
      description: "Refrigerantes, sucos naturais e cervejas para acompanhar seu pedido.",
      icon: <Coffee size={24} />,
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-demello-red font-bold tracking-wider uppercase text-sm mb-2">Nosso Cardápio</h2>
        <h3 className="text-4xl md:text-5xl font-display text-demello-green">
          Delícias Feitas Para Você
        </h3>
        <div className="w-24 h-1 bg-demello-yellow mx-auto mt-6 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};