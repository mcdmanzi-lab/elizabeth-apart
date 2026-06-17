import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import RoomCards from './components/RoomCards';
import GallerySection from './components/GallerySection';
import BookingForm from './components/BookingForm';
import ExportPanel from './components/ExportPanel';
import { Mail, Phone, MapPin, Landmark, CheckCircle, X, ExternalLink } from 'lucide-react';

export default function App() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [successSummary, setSuccessSummary] = useState<any | null>(null);

  // Callback when user clicks "Check Availability" on any room card
  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    
    // Smooth scroll down to the booking form
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Place focus on the Check-in date element after a slight delay
    setTimeout(() => {
      const checkInInput = document.getElementById('checkInDate');
      if (checkInInput) {
        checkInInput.focus();
      }
    }, 600);
  };

  const handleBookingSuccess = (formSummary: any) => {
    setSuccessSummary(formSummary);
  };

  const closeSuccessModal = () => {
    setSuccessSummary(null);
    setSelectedRoomId('');
  };

  const partnerLinks = [
    { name: 'Official Booking.com Listing', href: 'https://booking.com', logo: 'Booking.com' },
    { name: 'Expedia Premium Rates', href: 'https://expedia.com', logo: 'Expedia' },
    { name: 'Agoda Exec Residences', href: 'https://agoda.com', logo: 'Agoda' },
    { name: 'Plut Properties Sales Portfolio', href: 'https://plutproperties.com', logo: 'Plut Properties' }
  ];

  return (
    <div className="bg-golf-sand min-h-screen text-golf-dark overflow-x-hidden selection:bg-golf-gold selection:text-golf-green">
      
      {/* 1. Stick Premium Header & Logo Menu */}
      <Navbar />

      {/* 2. Hero Interactive Stage */}
      <Hero />

      {/* 3. Walkable Nyarutarama Overview Section */}
      <Overview />

      {/* 4. Luxury Suite and Dwellings Selection */}
      <RoomCards onSelectRoom={handleSelectRoom} />

      {/* 5. Virtual Category Gallery & Lightbox Viewer */}
      <GallerySection />

      {/* 6. Intelligent Booking & Inquiry Section */}
      <BookingForm selectedRoomId={selectedRoomId} onSuccess={handleBookingSuccess} />

      {/* 7. Deliverable Copy-Paste HTML panel for instant run */}
      <ExportPanel />

      {/* 8. Elegant Footer */}
      <footer className="bg-golf-dark text-white pt-20 pb-12 border-t border-white/5 relative overflow-hidden">
        {/* Subtle geometric background logo */}
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-20 translate-y-20">
          <Landmark className="h-80 w-80 text-golf-gold" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            
            {/* Column 1: Brand Info */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 text-golf-gold mb-6">
                  <span className="font-serif text-2xl font-semibold tracking-wide uppercase">
                    Elizabeth Golf Apartment
                  </span>
                </div>
                <p className="font-sans text-xs text-white/50 leading-relaxed max-w-sm font-light mb-6">
                  43 KG 9 Ave, Nyarutarama, Kigali, Rwanda.<br />
                  A prime luxury real estate masterwork. Positioned safely in Nyarutarama overlooking the beautiful 18-hole Kigali Golf Course. Designed for business executives, foreign expatriates, and modern wealth portfolios.
                </p>
              </div>
              <p className="text-white/30 text-xs font-light">
                &copy; {new Date().getFullYear()} Elizabeth Golf Apartment. All reserved property elements.
              </p>
            </div>

            {/* Column 2: Partner Portals */}
            <div className="md:col-span-3">
              <h5 className="text-xs font-bold tracking-widest text-golf-gold uppercase mb-6">
                Corporate Portals
              </h5>
              <ul className="space-y-4 text-xs font-light text-white/70">
                {partnerLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="group flex items-center space-x-1.5 hover:text-golf-gold duration-200"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div className="md:col-span-4">
              <h5 className="text-xs font-bold tracking-widest text-golf-gold uppercase mb-6">
                Contacts & Location
              </h5>
              <div className="space-y-4 text-xs font-light">
                <div className="flex items-start space-x-3 text-white/70">
                  <MapPin className="h-4 w-4 text-golf-gold flex-shrink-0 mt-0.5" />
                  <p className="leading-snug">43 KG 9 Ave, Nyarutarama, Kigali, Rwanda</p>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <Mail className="h-4 w-4 text-golf-gold flex-shrink-0" />
                  <p>concierge@elizabethgolf.com</p>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <Phone className="h-4 w-4 text-golf-gold flex-shrink-0" />
                  <p className="font-mono text-golf-gold leading-none">+250 788 888 888 (WhatsApp Line)</p>
                </div>
              </div>

              <div className="mt-8 flex items-center space-x-4 text-xs text-white/40">
                <span className="hover:text-golf-gold cursor-pointer transition-colors duration-200">📷 Instagram</span>
                <span className="text-white/10">•</span>
                <span className="hover:text-golf-gold cursor-pointer transition-colors duration-200">🐦 Twitter</span>
                <span className="text-white/10">•</span>
                <span className="hover:text-golf-gold cursor-pointer transition-colors duration-200">👔 LinkedIn</span>
              </div>
            </div>

          </div>

          {/* Bottom credit block */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30 font-light">
            <p className="flex items-center space-x-1.5 justify-center sm:justify-start">
              <span>Secure Diplomatic Enclave Support • Nyarutarama Area</span>
            </p>
            <p className="text-center sm:text-right">
              Powered in Collaboration with <span className="text-golf-gold font-normal">Plut Properties Ltd.</span>
            </p>
          </div>

        </div>
      </footer>

      {/* 9. POPUP SUCCESS MODAL */}
      {successSummary && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full shadow-2xl border border-gray-100 text-center relative max-h-[90vh] overflow-y-auto">
            {/* Close Cross */}
            <button
              onClick={closeSuccessModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 p-1 bg-gray-50 hover:bg-gray-100 rounded-full duration-200"
              aria-label="Close message popup"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Success Shield */}
            <div className="w-16 h-16 bg-golf-green/10 text-golf-green p-4 rounded-full mx-auto mb-4 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-golf-green" />
            </div>

            <h3 className="font-serif text-2xl text-golf-green font-semibold leading-tight">
              Inquiry Pack Transmitted!
            </h3>
            <p className="text-xs text-gray-400 font-light mt-2 max-w-sm mx-auto">
              Your luxury stay reservation details have been securely synchronized with our elite booking coordinators.
            </p>

            {/* Form submission facts overview list */}
            <div className="bg-golf-sand text-golf-dark p-5 rounded border border-gray-200 text-left my-6 text-xs space-y-2.5 leading-relaxed font-sans shadow-inner">
              <p className="border-b border-gray-200/50 pb-1 mb-2">
                <span className="font-bold uppercase tracking-wider text-[10px] text-golf-gold block">Primary Client</span>
                <span className="text-sm font-semibold">{successSummary.fullName}</span>
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Email Address</span>
                  <span className="font-medium truncate block">{successSummary.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Phone Number</span>
                  <span className="font-medium block">{successSummary.phoneNumber}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Suite Selected</span>
                  <span className="font-medium block">{successSummary.chosenSuiteName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Inquiry Category</span>
                  <span className="font-medium uppercase block text-golf-green font-bold">{successSummary.inquiryType}</span>
                </div>
              </div>

              {successSummary.checkInDate && successSummary.checkOutDate && (
                <div className="border-t border-gray-200/50 pt-2.5 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Check-in</span>
                    <span className="font-semibold block">{successSummary.checkInDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-light tracking-wide block">Check-out</span>
                    <span className="font-semibold block">{successSummary.checkOutDate}</span>
                  </div>
                </div>
              )}

              {successSummary.estimatedTotal !== null && (
                <div className="border-t border-gray-200 pt-3 flex items-center justify-between text-[#121E15]">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block">Stay Quote</span>
                    <span className="text-xs font-semibold">{successSummary.nightsCount} Nights Stay</span>
                  </div>
                  <span className="text-xl font-black text-golf-green">
                    ${successSummary.estimatedTotal.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <p className="text-[11px] text-gray-400 font-light italic leading-snug mb-6">
              An elite desk clerk or licensed Plut Properties Partner will contact you via WhatsApp / email within 2 hours.
            </p>

            <button
              onClick={closeSuccessModal}
              className="w-full py-4 bg-golf-green hover:bg-golf-dark hover:text-white text-golf-gold font-bold uppercase tracking-widest text-xs rounded-sm transition-colors duration-300"
            >
              Return to Website
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
