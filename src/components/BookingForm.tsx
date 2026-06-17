import React, { useState, useEffect } from 'react';
import { Calendar, Users, Briefcase, Mail, Phone, User, Settings, CheckCircle } from 'lucide-react';
import { APARTMENTS_DATA } from '../data';

interface BookingFormProps {
  selectedRoomId: string;
  onSuccess: (summary: any) => void;
}

export default function BookingForm({ selectedRoomId, onSuccess }: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [apartmentType, setApartmentType] = useState('general');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [inquiryType, setInquiryType] = useState<'short-term' | 'long-term' | 'investment'>('short-term');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-update apartment choice from parent selection
  useEffect(() => {
    if (selectedRoomId) {
      setApartmentType(selectedRoomId);
      // Auto-set appropriate inquiry type based on room context
      setInquiryType('short-term');
    }
  }, [selectedRoomId]);

  // Pricing Estimator Block
  const [estimatedTotal, setEstimatedTotal] = useState<number | null>(null);
  const [nightsCount, setNightsCount] = useState<number>(0);

  useEffect(() => {
    if (checkInDate && checkOutDate && apartmentType !== 'general') {
      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
      
      if (nights > 0) {
        setNightsCount(nights);
        const selectedRoom = APARTMENTS_DATA.find(r => r.id === apartmentType);
        if (selectedRoom) {
          let baseCost = selectedRoom.pricePerNight * nights;
          // Apply discounts for longer rental inquiries
          if (inquiryType === 'long-term') {
            baseCost = Math.round(baseCost * 0.82); // 18% discount for monthly/long term queries
          } else if (inquiryType === 'investment') {
            baseCost = selectedRoom.pricePerNight * 365; // annualize
          }
          setEstimatedTotal(baseCost);
        } else {
          setEstimatedTotal(null);
        }
      } else {
        setNightsCount(0);
        setEstimatedTotal(null);
      }
    } else {
      setNightsCount(0);
      setEstimatedTotal(null);
    }
  }, [checkInDate, checkOutDate, apartmentType, inquiryType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phoneNumber) {
      alert('Please fill out your Name, Email, and Phone Number.');
      return;
    }

    setIsSubmitting(true);

    // Simulate concierge synchronization build
    setTimeout(() => {
      setIsSubmitting(false);

      const chosenSuiteName = APARTMENTS_DATA.find(r => r.id === apartmentType)?.name || 'General Residence Information';

      onSuccess({
        fullName,
        email,
        phoneNumber,
        chosenSuiteName,
        checkInDate,
        checkOutDate,
        nightsCount,
        guestsCount,
        inquiryType,
        estimatedTotal,
        message
      });

      // Reset Form fields
      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setApartmentType('general');
      setCheckInDate('');
      setCheckOutDate('');
      setGuestsCount(1);
      setInquiryType('short-term');
      setMessage('');
    }, 1200);
  };

  return (
    <section id="booking" className="py-24 bg-golf-sand scroll-mt-20 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information & Left Side Copy */}
          <div className="lg:col-span-5">
            <p className="text-golf-gold text-xs uppercase tracking-widest font-bold mb-3">
              Kigali Concierge Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-golf-green mb-6 leading-tight">
              Begin Your Premium Stay
            </h2>
            <p className="font-sans text-gray-600 font-light text-sm sm:text-base leading-relaxed mb-8">
              Submit your inquiry details below. Whether you require a transient luxury corporate suite, a multi-month expatriate relocation lease, or a stable high-yielding golf-estate real estate investment, our dedicated short-term hosting desk and <strong>Plut Properties Partnership</strong> agents stand ready to welcome you.
            </p>

            {/* Factual bullet items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-golf-gold/10 text-golf-green p-2 rounded-full mt-1">
                  <Mail className="h-5 w-5 text-golf-green" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-semibold text-golf-green">Email Communications</h4>
                  <p className="text-sm font-light text-gray-500">concierge@elizabethgolf.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-golf-gold/10 text-golf-green p-2 rounded-full mt-1">
                  <Phone className="h-5 w-5 text-golf-green" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-semibold text-golf-green">WhatsApp Call Hotline</h4>
                  <p className="text-sm font-light text-gray-500">+250 788 888 888 (English & French)</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-golf-gold/10 text-golf-green p-2 rounded-full mt-1">
                  <Settings className="h-5 w-5 text-golf-green" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-semibold text-golf-green">Professional Agent Alliances</h4>
                  <p className="text-sm font-light text-gray-500">Bespoke portfolio synchronization powered by Plut Properties.</p>
                </div>
              </div>
            </div>

            {/* Virtual Map preview watermark */}
            <div className="mt-12 p-6 rounded bg-white border border-stone-200 hidden sm:block shadow-sm">
              <span className="text-[10px] font-bold tracking-widest uppercase text-golf-gold block mb-2">Elizabeth Position Coordinates</span>
              <p className="font-sans text-xs text-golf-green/80 font-semibold mb-1">43 KG 9 Ave, Nyarutarama, Kigali, Rwanda</p>
              <p className="font-sans text-xs text-gray-400 font-light leading-snug">Positioned secure in Kigali`s top walkable embassy district, adjacent to the premier 18-hole Golf Course.</p>
            </div>
          </div>

          {/* Core Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 sm:p-10 shadow-xl relative">
            <div className="border-b border-stone-100 pb-6 mb-8">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-golf-green">Real-Time Inquiry Portal</h3>
              <p className="text-xs text-gray-500 mt-1 font-light">Complete this form to receive immediate portfolio details and rate calculations.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <User className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="E.g., Audrey Belmont"
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark animate-all"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Mail className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g., audrey@agency.com"
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark animate-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone Number */}
                <div>
                  <label htmlFor="phoneNumber" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Phone className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Phone / WhatsApp
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="E.g., +250 788 123 456"
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark animate-all"
                  />
                </div>

                {/* Inquiry Intent type */}
                <div>
                  <label htmlFor="inquiryType" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Briefcase className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Inquiry Intent type
                  </label>
                  <select
                    id="inquiryType"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as any)}
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark h-11 animate-all"
                  >
                    <option value="short-term">Short-term stay (1-14 Days)</option>
                    <option value="long-term">Long-term lease (1-12 Months)</option>
                    <option value="investment">Property Wealth Investment</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Selected Suite layout */}
                <div>
                  <label htmlFor="apartmentType" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">
                    Suite / Apartment layouts
                  </label>
                  <select
                    id="apartmentType"
                    value={apartmentType}
                    onChange={(e) => setApartmentType(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark h-11 animate-all"
                  >
                    <option value="general">Suite layout details...</option>
                    {APARTMENTS_DATA.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} (${room.pricePerNight}/n)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests count */}
                <div>
                  <label htmlFor="guestsCount" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Users className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Number of Guests
                  </label>
                  <select
                    id="guestsCount"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark h-11 animate-all"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ Guests (Requires Suite Annex)</option>
                  </select>
                </div>
              </div>

              {/* Booking Dates Selection Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Check In Date */}
                <div>
                  <label htmlFor="checkInDate" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Calendar className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Check-in Date
                  </label>
                  <input
                    id="checkInDate"
                    type="date"
                    required={inquiryType === 'short-term' || inquiryType === 'long-term'}
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark animate-all"
                  />
                </div>

                {/* Check Out Date */}
                <div>
                  <label htmlFor="checkOutDate" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2 flex items-center">
                    <Calendar className="h-3.5 w-3.5 text-golf-gold mr-1.5" />
                    Check-out Date
                  </label>
                  <input
                    id="checkOutDate"
                    type="date"
                    required={inquiryType === 'short-term' || inquiryType === 'long-term'}
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark animate-all"
                  />
                </div>
              </div>

              {/* Dynamic Real-time price panel wrapper */}
              {estimatedTotal !== null && (
                <div className="bg-golf-green/5 border border-golf-green/10 rounded p-5 flex items-center justify-between text-golf-green mt-4 flex-col sm:flex-row text-center sm:text-left gap-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-golf-gold block">Real-time estimate</span>
                    <p className="font-serif text-lg font-semibold mt-1">
                      {nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'} stay • {guestsCount} {guestsCount === 1 ? 'Guest' : 'Guests'}
                    </p>
                    {inquiryType === 'long-term' && (
                      <em className="text-xs text-stone-500 block mt-0.5">18% Monthly Contract discount applied!</em>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-light block tracking-widest uppercase">Concierge Estimate</span>
                    <span className="text-2.5xl font-black text-golf-green font-sans tracking-tight">
                      ${estimatedTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}

              {/* Inquiry Message Text */}
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider font-semibold text-golf-green mb-2">
                  Special requests & instructions
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your flight time, preferred bed settings, corporate billing setups, or investment requirements..."
                  className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-golf-green focus:ring-1 focus:ring-golf-green text-golf-dark resize-none animate-all"
                ></textarea>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-golf-green hover:bg-golf-dark text-golf-gold hover:text-white font-semibold text-xs uppercase tracking-widest rounded-sm transition-colors duration-300 shadow-xl shadow-golf-green/10 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-golf-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Transmitting details...</span>
                  </>
                ) : (
                  <span>Send Concierge Inquiry</span>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
