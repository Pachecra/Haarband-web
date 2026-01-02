import React from 'react';
import { SALON_INFO } from '../constants';
import { Button } from './Button';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://png.pngtree.com/background/20230516/original/pngtree-salon-with-barber-chair-in-dark-hallway-picture-image_2599846.jpg" 
          alt="Salon Atmosphere" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/50 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white max-w-4xl mt-16">
        <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase mb-4 text-gold-500 font-bold">
          {SALON_INFO.tagline}
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          {SALON_INFO.headline}
        </h1>
        <p className="font-sans text-stone-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          {SALON_INFO.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="white" onClick={onBookClick}>
            Termin vereinbaren
          </Button>
          <a href="#services" className="inline-block">
             <Button variant="primary" className="bg-transparent border-white hover:bg-white hover:text-stone-900 text-white">
               Preise ansehen
             </Button>
          </a>
        </div>
      </div>
    </section>
  );
};