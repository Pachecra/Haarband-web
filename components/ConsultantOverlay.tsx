import React from 'react';
import { X, Briefcase, Camera, TrendingUp, Layout } from 'lucide-react';
import { PHOTO_IDEAS, BUSINESS_BENEFITS } from '../constants';

interface ConsultantOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultantOverlay: React.FC<ConsultantOverlayProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="relative z-10 w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto animate-slide-in">
        <div className="sticky top-0 bg-stone-850 text-white p-6 flex justify-between items-center shadow-lg">
          <div>
            <h2 className="font-serif text-2xl">Konzept & Strategie</h2>
            <p className="text-stone-400 text-sm">Web Design Proposal für "Haarband Friseur"</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-700 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 space-y-12 bg-stone-50 min-h-full">
          
          {/* Section 1: 2k Justification */}
          <section className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-gold-500">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-gold-600" />
              <h3 className="font-serif text-xl font-bold text-stone-850">Der "2.000 € Wert" (ROI)</h3>
            </div>
            <div className="grid gap-4">
              {BUSINESS_BENEFITS.map((benefit, idx) => (
                <div key={idx} className="pb-4 border-b border-stone-100 last:border-0 last:pb-0">
                  <h4 className="font-bold text-stone-800 mb-1">{benefit.title}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Content Strategy */}
          <section className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-stone-850">
             <div className="flex items-center gap-3 mb-6">
              <Camera className="w-6 h-6 text-stone-850" />
              <h3 className="font-serif text-xl font-bold text-stone-850">Content Ideen (Fotos)</h3>
            </div>
            <p className="text-sm text-stone-500 mb-4">
              Für den "Professionalism meets Authenticity" Look müssen diese 5 Fotos produziert werden:
            </p>
            <div className="space-y-4">
               {PHOTO_IDEAS.map((idea, idx) => (
                 <div key={idx} className="flex gap-4">
                   <span className="font-serif font-bold text-stone-300 text-xl">0{idx + 1}</span>
                   <div>
                     <h4 className="font-bold text-stone-800">{idea.title}</h4>
                     <p className="text-stone-600 text-sm mb-1">{idea.description}</p>
                     <p className="text-xs text-gold-600 italic">Warum? {idea.reason}</p>
                   </div>
                 </div>
               ))}
            </div>
          </section>

          {/* Section 3: Sitemap */}
          <section className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-stone-400">
             <div className="flex items-center gap-3 mb-6">
              <Layout className="w-6 h-6 text-stone-850" />
              <h3 className="font-serif text-xl font-bold text-stone-850">Sitemap Struktur</h3>
            </div>
            <ul className="space-y-2 text-stone-700">
              <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> <strong>Home:</strong> Emotionaler Einstieg, klarer CTA.</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> <strong>Services:</strong> Detaillierte Preisliste (Transparenz).</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> <strong>Gallery:</strong> Handwerksbeweis (Bildergrid).</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> <strong>About:</strong> "Der persönliche Touch".</li>
              <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gold-500 rounded-full"></div> <strong>Booking Widget:</strong> Conversion Engine (Planity/Shore).</li>
            </ul>
          </section>

          {/* Section 4: Conversion Strategy */}
           <section className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-600">
             <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-6 h-6 text-green-700" />
              <h3 className="font-serif text-xl font-bold text-stone-850">Conversion Strategie</h3>
            </div>
            <div className="space-y-4 text-sm text-stone-600">
              <p>
                <strong>1. Sticky CTA:</strong> Der "Termin buchen" Button ist immer sichtbar, egal wie tief der Kunde scrollt.
              </p>
              <p>
                <strong>2. Integration Buchungstool:</strong> Wir binden Shore oder Planity per iFrame oder Overlay ein. Vorteil: Datenabgleich in Echtzeit, automatische Erinnerungs-SMS an Kunden (reduziert No-Shows drastisch).
              </p>
              <p>
                <strong>3. Social Proof:</strong> Die Google Reviews Sektion ist strategisch nach den Preisen platziert, um Kaufentscheidungen zu bestätigen ("Ist es das Geld wert? Ja, siehe Julia M.").
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};