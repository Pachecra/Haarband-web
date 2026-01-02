import React from 'react';
import { CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        
        <h2 className="font-serif text-4xl text-stone-850 mb-8">
            Mehr als nur Haare schneiden
        </h2>
        
        <div className="w-24 h-1 bg-gold-500 mx-auto mb-10"></div>

        <p className="font-sans text-stone-600 text-lg leading-relaxed mb-8">
            Im Herzen von Heidelberg, in der Poststraße 42, finden Sie einen Ort der Ruhe und des guten Stils. Wir glauben daran, dass ein Friseurbesuch mehr ist als eine Dienstleistung – es ist eine Auszeit für Sie.
        </p>
        <p className="font-sans text-stone-600 text-lg leading-relaxed mb-12">
            Unser Anspruch ist "Bodenständig aber professionell". Keine abgehobenen Allüren, sondern ehrliche Beratung und handwerkliche Präzision, die genau zu Ihrem Typ passt.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-stone-50 p-6 rounded border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-gold-600" />
                    <h4 className="font-serif font-bold text-stone-800">Typberatung</h4>
                </div>
                <p className="text-stone-600 text-sm">Persönliche Beratung ohne Zeitdruck, passend zu Ihrem Stil.</p>
            </div>
            
            <div className="bg-stone-50 p-6 rounded border border-stone-100">
                 <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-gold-600" />
                    <h4 className="font-serif font-bold text-stone-800">Qualität</h4>
                </div>
                <p className="text-stone-600 text-sm">Verwendung hochwertiger, schonender Produkte für gesundes Haar.</p>
            </div>

            <div className="bg-stone-50 p-6 rounded border border-stone-100">
                 <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-gold-600" />
                    <h4 className="font-serif font-bold text-stone-800">Handwerk</h4>
                </div>
                <p className="text-stone-600 text-sm">Meisterliches Handwerk & regelmäßige Fortbildungen des Teams.</p>
            </div>
        </div>

      </div>
    </section>
  );
};