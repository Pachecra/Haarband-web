import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { ConsultantOverlay } from './components/ConsultantOverlay';
import { SALON_INFO } from './constants';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);

  // Handle scroll for sticky header effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const openBooking = () => setIsBookingOpen(true);

  return (
    <div className="font-sans text-stone-900 bg-stone-50 min-h-screen">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <div className={`flex items-center gap-2 font-serif font-bold text-2xl transition-colors ${isScrolled ? 'text-stone-850' : 'text-white'}`}>
            <Scissors className="w-6 h-6 rotate-[-15deg]" />
            <span>{SALON_INFO.name}</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Services', 'About', 'Reviews', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium uppercase tracking-wide hover:text-gold-500 transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}
              >
                {item === 'Home' ? 'Start' : item === 'Services' ? 'Preise' : item === 'About' ? 'Über uns' : item === 'Contact' ? 'Kontakt' : 'Bewertungen'}
              </a>
            ))}
            <Button 
              variant={isScrolled ? 'primary' : 'white'} 
              className="ml-4"
              onClick={openBooking}
            >
              Termin buchen
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-stone-850' : 'text-white'}`}
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-stone-100 shadow-xl py-6 px-6 flex flex-col gap-4">
            {['Home', 'Services', 'About', 'Reviews', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-stone-850 font-medium py-2 border-b border-stone-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item === 'Home' ? 'Start' : item === 'Services' ? 'Preise' : item === 'About' ? 'Über uns' : item === 'Contact' ? 'Kontakt' : 'Bewertungen'}
              </a>
            ))}
             <Button fullWidth onClick={() => { setIsMobileMenuOpen(false); openBooking(); }}>
              Termin buchen
            </Button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <Hero onBookClick={openBooking} />
        <Services />
        <About />
        <Reviews />
        <ContactSection />
      </main>

      <Footer />

      {/* Booking Overlay */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Consultant Strategy Overlay */}
      <ConsultantOverlay isOpen={isConsultantOpen} onClose={() => setIsConsultantOpen(false)} />

      {/* Floating Action Button for Consultant Mode */}
      <button
        onClick={() => setIsConsultantOpen(true)}
        className="fixed bottom-6 right-6 z-30 bg-stone-850 text-white px-5 py-3 rounded-full shadow-2xl hover:bg-gold-600 transition-all border-2 border-white font-bold text-sm flex items-center gap-2 group"
      >
        <span className="bg-gold-500 text-[10px] px-1.5 rounded text-stone-900 font-bold">ADMIN</span>
        <span>Strategie & Konzept</span>
      </button>

    </div>
  );
};

export default App;