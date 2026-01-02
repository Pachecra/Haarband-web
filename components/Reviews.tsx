import React from 'react';
import { REVIEWS } from '../constants';
import { Star } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-stone-100">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-stone-850 mb-2">Kundenstimmen</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="flex">
                {[1,2,3,4,5].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                ))}
             </div>
             <span className="text-stone-600 font-sans font-medium">4.9 / 5.0 auf Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-sm shadow-sm relative">
              {/* Quote Icon decorative */}
              <div className="absolute top-4 right-4 text-stone-200 text-6xl font-serif opacity-50 leading-none">
                "
              </div>
              
              <div className="flex text-gold-500 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 font-sans italic mb-6 relative z-10">
                "{review.text}"
              </p>
              <div className="flex justify-between items-center mt-auto border-t border-stone-100 pt-4">
                <span className="font-bold text-stone-800 font-serif">{review.author}</span>
                <span className="text-xs text-stone-400 font-sans uppercase">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="text-stone-500 hover:text-gold-600 underline text-sm transition-colors">
            Alle Bewertungen auf Google lesen
          </a>
        </div>
      </div>
    </section>
  );
};