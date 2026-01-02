import React from 'react';
import { X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-md"
        onClick={onClose}
      ></div>
      
      <div className="bg-white w-full max-w-4xl rounded-sm shadow-2xl relative z-10 overflow-hidden flex flex-col h-[90vh]">
        {/* Header */}
        <div className="bg-stone-850 p-4 flex justify-between items-center shrink-0">
          <h3 className="text-white font-serif text-xl">Online Terminbuchung</h3>
          <button onClick={onClose} className="text-white hover:text-gold-500 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Calendly Integration */}
        <div className="flex-grow w-full bg-white relative">
            <iframe 
                src="https://calendly.com/" 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                title="Calendly Scheduling"
                className="absolute inset-0"
            ></iframe>
        </div>
      </div>
    </div>
  );
};