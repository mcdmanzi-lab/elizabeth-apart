import { useState, useEffect } from 'react';
import { Menu, X, Compass } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        isScrolled || setIsScrolled(true);
      } else {
        !isScrolled || setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Overview', href: '#overview' },
    { name: 'Suites & Penthouses', href: '#rooms' },
    { name: 'Gallery & Inside Tour', href: '#gallery' },
    { name: 'Booking & Inquiries', href: '#booking' }
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-200/60 shadow-sm py-3'
          : 'bg-gradient-to-b from-black/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-golf-green flex items-center justify-center text-golf-gold text-xs font-bold shadow-md">
              E
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg sm:text-2xl font-semibold tracking-wide uppercase leading-none ${isScrolled ? 'text-golf-green' : 'text-golf-gold'}`}>
                Elizabeth
              </span>
              <span className={`font-sans text-xs sm:text-[10px] tracking-widest uppercase font-light ${isScrolled ? 'text-stone-500' : 'text-white/80'}`}>
                Golf Apartment • Kigali
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`${
                  isScrolled ? 'text-stone-600 hover:text-golf-green' : 'text-white hover:text-golf-gold'
                } text-[13px] tracking-wider uppercase font-semibold transition-colors duration-200`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              className="px-5 py-2.5 bg-golf-gold hover:bg-golf-gold-hover text-golf-green font-sans font-semibold text-xs uppercase tracking-widest rounded-sm transition-all duration-200 shadow shadow-black/20 hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Book Stay
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${
                isScrolled ? 'text-stone-800 hover:text-golf-green' : 'text-white hover:text-golf-gold'
              } p-2 duration-200 focus:outline-none`}
              aria-label="Toggle Navigation Options"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 border-b border-stone-200 shadow-xl transition-all duration-300 ${
          isOpen ? 'opacity-100 max-h-[400px]' : 'opacity-0 max-h-0 pointer-events-none'
        } overflow-hidden`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-[#1A1A1A] hover:text-golf-green px-3 py-2 text-sm uppercase tracking-wider font-semibold duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center px-4 py-3 bg-golf-gold hover:bg-golf-gold-hover text-golf-green font-semibold uppercase text-xs tracking-widest rounded-sm shadow duration-200"
          >
            Book Your Stay
          </a>
        </div>
      </div>
    </nav>
  );
}
