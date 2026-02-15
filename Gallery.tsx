import React from 'react';

export const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1593560708920-63984dc36f3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-demello-red font-bold tracking-wider uppercase text-sm mb-2">Galeria de Fotos</h2>
        <h3 className="text-4xl font-display text-demello-green">
          Momentos de Sabor
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg h-64">
            <img 
              src={img} 
              alt={`Pizza Gallery ${index + 1}`} 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-bold text-lg">DeMello Especial</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};