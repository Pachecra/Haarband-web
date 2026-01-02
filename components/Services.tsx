import React from 'react';
import { SERVICES } from '../constants';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl text-stone-850 mb-4">Unser Angebot</h2>
          <div className="w-16 h-0.5 bg-gold-600 mx-auto"></div>
          <p className="mt-4 text-stone-600 font-sans max-w-2xl mx-auto">
            Ob klassischer Schnitt oder modernes Styling – wir bieten Ihnen professionelle Handwerkskunst in entspannter Atmosphäre.
          </p>
        </div>

        <div className="space-y-24">
          {SERVICES.map((category, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Image Section */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 border-2 border-gold-500 transform translate-x-4 translate-y-4 rounded-sm transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <div className="relative h-[500px] w-full overflow-hidden rounded-sm shadow-lg">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                </div>
              </div>

              {/* List Section */}
              <div className="w-full md:w-1/2">
                <h3 className="font-serif text-3xl text-stone-850 mb-8 border-b border-gold-200 pb-4 inline-block">
                  {category.title}
                </h3>
                <ul className="space-y-8">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="group">
                      <div className="flex justify-between items-baseline mb-2">
                        <span className="font-sans font-medium text-stone-800 text-xl group-hover:text-gold-600 transition-colors">
                          {item.name}
                        </span>
                        <div className="flex-grow mx-4 border-b border-dotted border-stone-300 relative top-[-6px]"></div>
                        <span className="font-serif text-stone-850 font-bold text-xl">
                          {item.price}
                        </span>
                      </div>
                      {item.description && (
                        <span className="text-sm text-stone-500 font-light italic">
                          {item.description}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};