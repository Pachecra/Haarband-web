import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SALON_INFO } from '../constants';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-stone-850 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Info */}
          <div>
            <h2 className="font-serif text-4xl mb-8 text-white">Besuchen Sie uns</h2>
            <p className="text-stone-300 mb-8 font-light text-lg">
                Wir freuen uns darauf, Sie in unserem Salon in Heidelberg begrüßen zu dürfen. Vereinbaren Sie Ihren Termin bequem online oder telefonisch.
            </p>

            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-gold-600 p-3 rounded-full">
                        <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gold-500 mb-1">Adresse</h4>
                        <p className="text-stone-300">{SALON_INFO.address}</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="bg-stone-700 p-3 rounded-full">
                        <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gold-500 mb-1">Telefon</h4>
                        <a href={`tel:${SALON_INFO.phone}`} className="text-stone-300 hover:text-white transition-colors">{SALON_INFO.phone}</a>
                    </div>
                </div>

                 <div className="flex items-start gap-4">
                    <div className="bg-stone-700 p-3 rounded-full">
                        <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gold-500 mb-1">Öffnungszeiten</h4>
                        <p className="text-stone-300">Di - Fr: 09:00 - 18:00</p>
                        <p className="text-stone-300">Sa: 09:00 - 14:00</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] w-full rounded-sm overflow-hidden border-4 border-stone-700 shadow-2xl">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.366477610344!2d8.67243331567433!3d49.4076839793466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797c1050fc903a9%3A0x6442654f5a346510!2sPoststra%C3%9Fe%2042%2C%2069115%20Heidelberg!5e0!3m2!1sde!2sde!4v1680000000000!5m2!1sde!2sde" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};