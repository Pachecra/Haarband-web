import React from 'react';
import { SALON_INFO } from '../constants';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-850 text-stone-300 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-white mb-6 tracking-wide">
              {SALON_INFO.name}
            </h3>
            <p className="mb-6 font-light">
              Ihr Friseur für authentisches Styling in Heidelberg. Wir freuen uns auf Ihren Besuch.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold-500 transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-gold-500 transition-colors"><Facebook className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-500 mt-1 shrink-0" />
                <span>{SALON_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-500 shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:text-white transition-colors">{SALON_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                <a href={`mailto:${SALON_INFO.email}`} className="hover:text-white transition-colors">{SALON_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Öffnungszeiten</h4>
            <ul className="space-y-2 font-light">
              <li className="flex justify-between">
                <span>Di - Fr</span>
                <span>09:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Samstag</span>
                <span>09:00 - 14:00</span>
              </li>
              <li className="flex justify-between text-stone-500">
                <span>So & Mo</span>
                <span>Geschlossen</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-16 pt-8 text-center text-xs text-stone-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Haarband Friseur. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Impressum</a>
            <a href="#" className="hover:text-white">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};