import { MapPin, DollarSign, Activity } from 'lucide-react';
import heroBgImg from '../assets/images/pool.jpg';

export default function Hero() {
  return (
    <header id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Immersive Full-Screen Background Image */}
      <div className="absolute inset-0 z-0">
        <picture>
          {/* Main Exterior dusk rendering (matches Picture 5) */}
          <img
            src={heroBgImg}
            alt="Elizabeth Golf Apartment Exterior Dusk View"
            className="w-full h-full object-cover scale-102 filter brightness-[0.43]"
            referrerPolicy="no-referrer"
          />
        </picture>
        {/* Elegant overlay gradient to raise legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-golf-green/80 via-black/30 to-black/70 z-10" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-32">
        <div className="inline-flex items-center space-x-2 bg-golf-gold/15 border border-golf-gold/30 px-4 py-1.5 rounded-full mb-6 max-w-max mx-auto backdrop-blur-sm animate-pulse">
          <span className="h-2 w-2 rounded-full bg-golf-gold"></span>
          <span className="text-golf-gold text-xs uppercase tracking-widest font-semibold">
            Premium Residence • Nyarutarama
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7.5xl text-white font-medium tracking-tight leading-[1.1] mb-6 drop-shadow-md">
          Luxury Living Overlooking <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-golf-gold via-yellow-200 to-white font-semibold italic">
            Kigali Golf Course
          </span>
        </h1>

        <p className="font-sans text-white/80 text-base sm:text-lg lg:text-xl font-light tracking-wide max-w-3xl mx-auto mb-10 leading-relaxed">
          Escape in style. Exceptional high-end furnished suites designed for discerning travelers, international expats, and savvy real estate investors, positioned in Kigali’s premier diplomatic district.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <a
            href="#booking"
            className="w-full sm:w-auto px-8 py-4 bg-golf-gold hover:bg-golf-gold-hover text-golf-green font-semibold rounded-sm text-sm uppercase tracking-wildest transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl hover:shadow-golf-gold/20"
          >
            Book Your Stay
          </a>
          <a
            href="#gallery"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-sm text-sm uppercase tracking-wildest transition-all duration-300 border border-white/20 hover:border-white/50 backdrop-blur-sm transform hover:-translate-y-0.5"
          >
            View Gallery
          </a>
        </div>
      </div>

      {/* Floating Quick-Facts Bar (Anchored at lower viewport) */}
      <div className="absolute bottom-10 left-4 right-4 z-20 max-w-5xl mx-auto md:bottom-12">
        <div className="bg-golf-dark/90 backdrop-blur-lg border border-white/10 rounded-lg p-5 sm:p-6 shadow-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 sm:divide-x sm:divide-white/10">
          
          {/* Quick-Fact 1: Location */}
          <div className="flex items-center space-x-4 pl-2 sm:pl-0">
            <div className="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">
                Prime Location
              </p>
              <h3 className="text-white font-serif text-lg font-medium leading-tight">
                Nyarutarama, Kigali
              </h3>
              <p className="text-golf-gold text-xs">Adjacent Golf Club</p>
            </div>
          </div>

          {/* Quick-Fact 2: Pricing */}
          <div className="flex items-center space-x-4 sm:pl-6 pl-2">
            <div className="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">
                Luxury Standard
              </p>
              <h3 className="text-white font-serif text-lg font-medium leading-tight">
                From $101 / Night
              </h3>
              <p className="text-golf-gold text-xs">Short & Long-term Rates</p>
            </div>
          </div>

          {/* Quick-Fact 3: Amenities */}
          <div className="flex items-center space-x-4 sm:pl-6 pl-2">
            <div className="bg-golf-gold/10 p-3 rounded-full text-golf-gold">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest leading-none mb-1">
                Wellness Living
              </p>
              <h3 className="text-white font-serif text-lg font-medium leading-tight">
                Infinite Pool & Gym
              </h3>
              <p className="text-golf-gold text-xs">24h Elite Front Desk</p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
